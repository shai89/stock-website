import { NextResponse } from 'next/server';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface StockData {
  ticker: string;
  companyName: string;
  price: number;
  revenuePerShare: number;
  epsTtm: number;
  profitMargin: number;   // as a percentage, e.g. 39.04
  growthRate5Y: number;   // EPS next 5Y %, e.g. 15.08
  forwardPE: number;
  bookPerShare: number;   // Book/sh
  // Raw snapshot for debugging missing fields
  missing: string[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.5',
  'Cache-Control': 'no-cache',
};

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').trim();

/** Parse Finviz value strings: "305.45B" → 305450000000, "39.04%" → 39.04, "15.98" → 15.98 */
function parseVal(s: string): number {
  if (!s || s === '-' || s === '') return 0;
  const pct = s.endsWith('%');
  const cleaned = s.replace('%', '').replace(',', '').trim();
  const suffix = cleaned.slice(-1).toUpperCase();
  const multiplier =
    suffix === 'B' ? 1e9 : suffix === 'M' ? 1e6 : suffix === 'K' ? 1e3 : 1;
  const n = parseFloat(cleaned.replace(/[BMKbmk]$/, ''));
  if (isNaN(n)) return 0;
  // For percentages strip the % but keep the raw number (e.g. 39.04% → 39.04)
  return pct ? n : n * multiplier;
}

function extractSnapshotMap(html: string): Record<string, string> {
  const map: Record<string, string> = {};
  const snapshotMatch = html.match(
    /<table[^>]*class="[^"]*snapshot-table2[^"]*"[^>]*>([\s\S]*?)<\/table>/i
  );
  if (!snapshotMatch) return map;

  const cells: string[] = [];
  const cellRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
  let m: RegExpExecArray | null;
  while ((m = cellRegex.exec(snapshotMatch[1])) !== null) {
    cells.push(stripTags(m[1]));
  }
  for (let i = 0; i + 1 < cells.length; i += 2) {
    const key = cells[i].trim();
    if (key) map[key] = cells[i + 1].trim();
  }
  return map;
}

function extractCompanyName(html: string): string {
  // Finviz: <h1 ...>MSFT</h1> or title tag
  const m =
    html.match(/<title>([^|<]+)/i) ||
    html.match(/<h2[^>]*class="[^"]*quote-header[^"]*"[^>]*>([^<]+)/i);
  if (!m) return '';
  // title is like "MSFT Stock Quote | Microsoft Corporation | Finviz"
  const parts = m[1].split('|');
  return parts.length > 1 ? parts[1].trim() : parts[0].trim();
}

function extractPrice(html: string, snap: Record<string, string>): number {
  const m =
    html.match(/class="[^"]*quote-price[^"]*"[^>]*>([\d.,]+)/i) ||
    html.match(/class="[^"]*price[^"]*"[^>]*>([\d.,]+)/i);
  if (m) return parseFloat(m[1].replace(',', ''));
  return parseVal(snap['Price'] || '0');
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticker = searchParams.get('t')?.toUpperCase().trim();

  if (!ticker || !/^[A-Z]{1,10}$/.test(ticker)) {
    return NextResponse.json({ error: 'טיקר לא תקין' }, { status: 400 });
  }

  try {
    const res = await fetch(`https://finviz.com/quote.ashx?t=${ticker}`, {
      headers: HEADERS,
      next: { revalidate: 0 },
    });

    if (res.status === 404) {
      return NextResponse.json({ error: `הטיקר "${ticker}" לא נמצא ב-Finviz` }, { status: 404 });
    }
    if (!res.ok) {
      return NextResponse.json(
        { error: `Finviz החזיר שגיאה ${res.status}` },
        { status: 502 }
      );
    }

    const html = await res.text();
    const snap = extractSnapshotMap(html);

    console.log(`[stock-data] ${ticker} — snapshot map (${Object.keys(snap).length} keys):`, snap);

    // ── Extract raw values ──────────────────────────────────────────────────
    const price = extractPrice(html, snap);
    const companyName = extractCompanyName(html);

    // Revenue per share = Sales / Shares Outstanding
    const salesRaw = snap['Sales'] || '';
    const sharesRaw = snap['Shs Outstand'] || '';
    const sales = parseVal(salesRaw);       // total annual revenue
    const shares = parseVal(sharesRaw);     // shares outstanding (absolute count)
    const revenuePerShare = shares > 0 ? sales / shares : 0;

    // EPS TTM
    const epsTtm = parseVal(snap['EPS (ttm)'] || '0');

    // Net profit margin — Finviz "Profit Margin" e.g. "39.04%"
    const profitMarginRaw = snap['Profit Margin'] || snap['Gross Margin'] || '';
    const profitMargin = parseVal(profitMarginRaw); // already numeric %

    // 5-year EPS growth estimate — "EPS next 5Y" e.g. "15.08%"
    const growthRaw = snap['EPS next 5Y'] || '';
    const growthRate5Y = parseVal(growthRaw);

    // Forward P/E
    const forwardPE = parseVal(snap['Forward P/E'] || '0');

    // Book value per share — "Book/sh"
    const bookPerShare = parseVal(snap['Book/sh'] || '0');

    console.log(`[stock-data] ${ticker} — parsed values:`, {
      companyName,
      price,
      salesRaw,
      sharesRaw,
      revenuePerShare,
      epsTtm,
      profitMarginRaw,
      profitMargin,
      growthRaw,
      growthRate5Y,
      forwardPE,
      bookPerShare,
    });

    // ── Track missing fields ────────────────────────────────────────────────
    const missing: string[] = [];
    if (!salesRaw || sales === 0) missing.push('הכנסות (Sales)');
    if (!sharesRaw || shares === 0) missing.push('מניות במחזור (Shs Outstand)');
    if (revenuePerShare === 0) missing.push('הכנסות למניה');
    if (epsTtm === 0) missing.push('EPS (ttm)');
    if (!profitMarginRaw || profitMargin === 0) missing.push('שולי רווח נקי (Profit Margin)');
    if (!growthRaw || growthRate5Y === 0) missing.push('קצב צמיחה 5Y (EPS next 5Y)');
    if (forwardPE === 0) missing.push('מכפיל רווח עתידי (Forward P/E)');
    if (bookPerShare === 0) missing.push('הון עצמי למניה (Book/sh)');

    const data: StockData = {
      ticker,
      companyName,
      price,
      revenuePerShare,
      epsTtm,
      profitMargin,
      growthRate5Y,
      forwardPE,
      bookPerShare,
      missing,
    };

    return NextResponse.json(data);
  } catch (err) {
    console.error('stock-data fetch error:', err);
    return NextResponse.json({ error: 'שגיאת שרת פנימית' }, { status: 500 });
  }
}
