import { NextResponse } from 'next/server';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Holding {
  name: string;
  pct: number;
  sector: string;
}

export interface SectorData {
  symbol: string;
  name: string;
  color: string;
  price: number;
  changePct: number;
  perfWeek: number;
  perfMonth: number;
  perfQuarter: number;
  perfHalfYear: number;
  perfYTD: number;
  perfYear: number;
  holdings: Holding[];
  error?: boolean;
  fetchedAt: number;
}

// ─── Sector Config ────────────────────────────────────────────────────────────

const SECTORS: { symbol: string; name: string; color: string }[] = [
  { symbol: 'XLK',  name: 'טכנולוגיה',       color: '#6366f1' },
  { symbol: 'XLF',  name: 'פיננסים',          color: '#22c55e' },
  { symbol: 'XLI',  name: 'תעשייה',           color: '#f97316' },
  { symbol: 'XLV',  name: 'בריאות',           color: '#ec4899' },
  { symbol: 'XLE',  name: 'אנרגיה',           color: '#eab308' },
  { symbol: 'XLB',  name: 'חומרים',           color: '#84cc16' },
  { symbol: 'XLY',  name: 'צריכה מחזורית',   color: '#f43f5e' },
  { symbol: 'XLP',  name: 'צריכה בסיסית',    color: '#14b8a6' },
  { symbol: 'XLC',  name: 'תקשורת',          color: '#8b5cf6' },
  { symbol: 'XLRE', name: 'נדל"ן',            color: '#06b6d4' },
  { symbol: 'PAVE', name: 'תשתיות',          color: '#a16207' },
];

// ─── Cache ────────────────────────────────────────────────────────────────────

const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

interface CacheEntry {
  data: SectorData[];
  ts: number;
}

const cache = new Map<string, CacheEntry>();

// ─── Parsing Helpers ──────────────────────────────────────────────────────────

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.5',
  'Cache-Control': 'no-cache',
};

/** Strip all HTML tags from a string */
const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').trim();

/** Parse a percentage string like "-2.25%" → -2.25 */
const parsePct = (s: string): number => {
  const n = parseFloat(s.replace('%', '').replace(/\s/g, ''));
  return isNaN(n) ? 0 : n;
};

/** Parse a price string like "139.78" → 139.78 */
const parsePrice = (s: string): number => {
  const n = parseFloat(s.replace(/[^0-9.-]/g, ''));
  return isNaN(n) ? 0 : n;
};

/**
 * Build a flat key→value map from the Finviz snapshot table.
 * The table has rows of paired cells: [label, value, label, value, ...]
 */
function extractSnapshotMap(html: string): Record<string, string> {
  const map: Record<string, string> = {};

  // Match all <td> cells that appear in the snapshot section
  // Finviz uses class="snapshot-td2" for labels and "snapshot-td2-cp" for value cells
  // We grab ALL td content inside the snapshot table and pair them
  const snapshotMatch = html.match(
    /<table[^>]*class="[^"]*snapshot-table2[^"]*"[^>]*>([\s\S]*?)<\/table>/i
  );
  if (!snapshotMatch) return map;

  const tableHtml = snapshotMatch[1];
  const cellRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
  const cells: string[] = [];
  let m: RegExpExecArray | null;

  while ((m = cellRegex.exec(tableHtml)) !== null) {
    cells.push(stripTags(m[1]));
  }

  // Pair up: cell[i] = key, cell[i+1] = value
  for (let i = 0; i + 1 < cells.length; i += 2) {
    const key = cells[i].trim();
    const val = cells[i + 1].trim();
    if (key) map[key] = val;
  }

  return map;
}

/**
 * Extract Top 10 Holdings from an ETF quote page.
 * Finviz renders a holdings table for ETFs.
 */
function extractHoldings(html: string): Holding[] {
  const holdings: Holding[] = [];

  // Look for the holdings table — Finviz ETF pages have a section with holding rows
  // Pattern: rows with ticker name, percentage, and sector category
  const holdingsSection = html.match(
    /<table[^>]*class="[^"]*holdings[^"]*"[^>]*>([\s\S]*?)<\/table>/i
  );
  if (!holdingsSection) {
    // Try alternative: look for the "Top 10 Holdings" heading and grab the next table
    const altMatch = html.match(
      /Top 10 Holdings[\s\S]{0,500}?<table[^>]*>([\s\S]*?)<\/table>/i
    );
    if (!altMatch) return holdings;

    const rows = altMatch[1].match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
    for (const row of rows.slice(1)) {
      // skip header row
      const cells = (row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || []).map((c) =>
        stripTags(c)
      );
      if (cells.length >= 2) {
        const pct = parsePct(cells[1] || '0');
        if (pct > 0) {
          holdings.push({
            name: cells[0] || '',
            pct,
            sector: cells[2] || '',
          });
        }
      }
    }
    return holdings.slice(0, 10);
  }

  const rows = holdingsSection[1].match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
  for (const row of rows.slice(1)) {
    const cells = (row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || []).map((c) =>
      stripTags(c)
    );
    if (cells.length >= 2) {
      const pct = parsePct(cells[1] || '0');
      if (pct > 0) {
        holdings.push({ name: cells[0] || '', pct, sector: cells[2] || '' });
      }
    }
  }
  return holdings.slice(0, 10);
}

/** Fetch and parse one ETF from Finviz */
async function fetchSector(
  sector: (typeof SECTORS)[0]
): Promise<SectorData> {
  const base: SectorData = {
    ...sector,
    price: 0,
    changePct: 0,
    perfWeek: 0,
    perfMonth: 0,
    perfQuarter: 0,
    perfHalfYear: 0,
    perfYTD: 0,
    perfYear: 0,
    holdings: [],
    fetchedAt: Date.now(),
  };

  try {
    const res = await fetch(
      `https://finviz.com/quote.ashx?t=${sector.symbol}`,
      { headers: HEADERS, next: { revalidate: 0 } }
    );

    if (!res.ok) {
      console.error(`Finviz fetch error for ${sector.symbol}: ${res.status}`);
      return { ...base, error: true };
    }

    const html = await res.text();
    const snap = extractSnapshotMap(html);

    // Price — look for the quote price element
    const priceMatch = html.match(
      /class="[^"]*quote-price[^"]*"[^>]*>([\d.,]+)/i
    ) || html.match(/class="[^"]*price[^"]*"[^>]*>([\d.,]+)/i);
    const price = priceMatch ? parsePrice(priceMatch[1]) : parsePrice(snap['Price'] || '0');

    // Change % — look for daily change
    const changeMatch = html.match(/([+-]?\d+\.\d+)%\s*<\/span>/);
    const changePct = changeMatch
      ? parsePct(changeMatch[1])
      : parsePct(snap['Change'] || '0');

    return {
      ...base,
      price,
      changePct,
      perfWeek: parsePct(snap['Perf Week'] || snap['Perf\nWeek'] || '0'),
      perfMonth: parsePct(snap['Perf Month'] || snap['Perf\nMonth'] || '0'),
      perfQuarter: parsePct(snap['Perf Quarter'] || snap['Perf\nQuarter'] || '0'),
      perfHalfYear: parsePct(snap['Perf Half Y'] || snap['Perf Half\nY'] || '0'),
      perfYTD: parsePct(snap['Perf YTD'] || '0'),
      perfYear: parsePct(snap['Perf Year'] || snap['Perf\nYear'] || '0'),
      holdings: extractHoldings(html),
      fetchedAt: Date.now(),
    };
  } catch (err) {
    console.error(`Error fetching ${sector.symbol}:`, err);
    return { ...base, error: true };
  }
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get('refresh') === '1';
  const cacheKey = 'all-sectors';

  // Check cache
  if (!forceRefresh) {
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      return NextResponse.json({
        data: cached.data,
        cached: true,
        fetchedAt: cached.ts,
      });
    }
  }

  // Fetch all sectors in parallel
  const results = await Promise.all(SECTORS.map(fetchSector));

  const entry: CacheEntry = { data: results, ts: Date.now() };
  cache.set(cacheKey, entry);

  return NextResponse.json({
    data: results,
    cached: false,
    fetchedAt: entry.ts,
  });
}
