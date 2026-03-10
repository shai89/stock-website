'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
  LabelList,
} from 'recharts';
import {
  FaSync,
  FaArrowUp,
  FaArrowDown,
  FaTimes,
  FaChartPie,
  FaFire,
  FaSnowflake,
  FaInfoCircle,
  FaExchangeAlt,
} from 'react-icons/fa';
import type { SectorData } from '@/app/api/sector-data/route';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';

// ─── Utilities ────────────────────────────────────────────────────────────────

const fmtPct = (n: number) => {
  if (n === 0) return '0.00%';
  return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
};

const fmtPrice = (n: number) => (n > 0 ? '$' + n.toFixed(2) : '—');

/** Map a performance value to a background color (red ↔ white ↔ green) */
function perfToColor(perf: number, alpha = 1): string {
  const intensity = Math.min(Math.abs(perf) / 4, 1); // clamp at ±4%
  if (perf > 0) {
    // green
    const r = Math.round(255 - 165 * intensity);
    const g = Math.round(255 - 40 * intensity);
    const b = Math.round(255 - 165 * intensity);
    return `rgba(${r},${g},${b},${alpha})`;
  } else if (perf < 0) {
    // red
    const r = Math.round(255 - 60 * intensity);
    const g = Math.round(255 - 165 * intensity);
    const b = Math.round(255 - 165 * intensity);
    return `rgba(${r},${g},${b},${alpha})`;
  }
  return `rgba(248,250,252,${alpha})`;
}

/** Readable time-since string */
function timeSince(ts: number): string {
  const secs = Math.floor((Date.now() - ts) / 1000);
  if (secs < 60) return 'לפני פחות מדקה';
  if (secs < 3600) return `לפני ${Math.floor(secs / 60)} דקות`;
  return `לפני ${Math.floor(secs / 3600)} שעות`;
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 animate-pulse space-y-3">
      <div className="flex justify-between items-start">
        <div className="h-7 w-16 bg-gray-200 rounded-lg" />
        <div className="h-5 w-12 bg-gray-200 rounded-lg" />
      </div>
      <div className="h-4 w-24 bg-gray-100 rounded" />
      <div className="h-8 w-20 bg-gray-200 rounded-lg" />
      <div className="h-4 w-16 bg-gray-100 rounded" />
    </div>
  );
}

// ─── Perf Badge ────────────────────────────────────────────────────────────────

function PerfBadge({ value, size = 'sm' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  const positive = value >= 0;
  const sizeClass = size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-base' : 'text-sm';
  return (
    <span
      className={`inline-flex items-center gap-1 font-bold ${sizeClass} ${
        positive ? 'text-emerald-600' : 'text-red-500'
      }`}
    >
      {positive ? <FaArrowUp className="text-xs" /> : <FaArrowDown className="text-xs" />}
      {fmtPct(value)}
    </span>
  );
}

// ─── Sector Tile (Heat Map Card) ──────────────────────────────────────────────

function SectorTile({
  sector,
  selected,
  onClick,
}: {
  sector: SectorData;
  selected: boolean;
  onClick: () => void;
}) {
  const bgColor = perfToColor(sector.perfMonth, 0.18);
  const borderColor = selected ? sector.color : perfToColor(sector.perfMonth, 0.5);

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="relative text-right w-full rounded-2xl p-5 transition-all shadow-sm hover:shadow-md cursor-pointer"
      style={{
        background: bgColor,
        border: `2px solid ${borderColor}`,
        outline: selected ? `3px solid ${sector.color}` : 'none',
        outlineOffset: '2px',
      }}
    >
      {selected && (
        <div
          className="absolute top-2 left-2 w-2 h-2 rounded-full"
          style={{ background: sector.color }}
        />
      )}
      <div className="flex items-start justify-between mb-1">
        <div className="flex flex-col items-end">
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
            style={{ background: sector.color }}
          >
            {sector.symbol}
          </span>
        </div>
        <div className="text-right">
          <p className="text-xs text-[var(--color-text-muted)] leading-none">{fmtPrice(sector.price)}</p>
          <p
            className={`text-xs font-semibold ${
              sector.changePct >= 0 ? 'text-emerald-600' : 'text-red-500'
            }`}
          >
            {fmtPct(sector.changePct)}
          </p>
        </div>
      </div>

      <p className="text-sm font-bold text-[var(--color-text-primary)] mb-2">{sector.name}</p>

      {/* Month — primary */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--color-text-muted)]">חודשי</span>
        <PerfBadge value={sector.perfMonth} size="md" />
      </div>

      {/* Week — secondary */}
      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-[var(--color-text-muted)]">שבועי</span>
        <PerfBadge value={sector.perfWeek} size="sm" />
      </div>
    </motion.button>
  );
}

// ─── Custom Bar Tooltip ───────────────────────────────────────────────────────

function BarTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1e293b] rounded-xl shadow-xl px-4 py-3 text-white text-sm min-w-[150px]">
      <p className="font-bold mb-2 text-center border-b border-white/20 pb-1">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4 py-0.5">
          <span style={{ color: p.color }}>{p.name}</span>
          <span className={`font-bold ${p.value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {fmtPct(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Scatter Tooltip ──────────────────────────────────────────────────────────

function ScatterTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: SectorData }> }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#1e293b] rounded-xl shadow-xl px-4 py-3 text-white text-sm">
      <p className="font-bold mb-1" style={{ color: d.color }}>{d.symbol} — {d.name}</p>
      <p>חודשי: <span className={d.perfMonth >= 0 ? 'text-emerald-400' : 'text-red-400'}>{fmtPct(d.perfMonth)}</span></p>
      <p>שבועי: <span className={d.perfWeek >= 0 ? 'text-emerald-400' : 'text-red-400'}>{fmtPct(d.perfWeek)}</span></p>
    </div>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({
  sector,
  onClose,
}: {
  sector: SectorData;
  onClose: () => void;
}) {
  const perfRows = [
    { label: 'שבועי', value: sector.perfWeek },
    { label: 'חודשי', value: sector.perfMonth },
    { label: 'רבעוני', value: sector.perfQuarter },
    { label: 'חצי שנה', value: sector.perfHalfYear },
    { label: 'מתחילת השנה', value: sector.perfYTD },
    { label: 'שנה', value: sector.perfYear },
  ];

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
      dir="rtl"
    >
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-6 py-5 flex items-center justify-between"
        style={{ background: sector.color }}
      >
        <div>
          <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-rubik)]">
            {sector.name}
          </h3>
          <p className="text-white/80 text-sm font-mono">{sector.symbol}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-white font-bold text-xl">{fmtPrice(sector.price)}</p>
            <p className={`text-sm font-semibold ${sector.changePct >= 0 ? 'text-emerald-200' : 'text-red-200'}`}>
              {fmtPct(sector.changePct)} היום
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
          >
            <FaTimes />
          </button>
        </div>
      </div>

      <div className="px-6 py-5 space-y-6">
        {/* Performance table */}
        <div>
          <h4 className="text-base font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
            ביצועים
          </h4>
          <div className="space-y-2">
            {perfRows.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-sm text-[var(--color-text-secondary)]">{label}</span>
                <div className="flex items-center gap-3">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${Math.min(Math.abs(value) * 8, 80)}px`,
                      background: value >= 0 ? '#10b981' : '#ef4444',
                      opacity: 0.6,
                    }}
                  />
                  <PerfBadge value={value} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Holdings */}
        {sector.holdings.length > 0 ? (
          <div>
            <h4 className="text-base font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
              Top 10 אחזקות
            </h4>
            <div className="space-y-2">
              {sector.holdings.map((h, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{ background: sector.color }}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{h.name}</p>
                    {h.sector && (
                      <p className="text-xs text-[var(--color-text-muted)]">{h.sector}</p>
                    )}
                  </div>
                  <div className="text-left flex-shrink-0">
                    <span
                      className="text-sm font-bold"
                      style={{ color: sector.color }}
                    >
                      {h.pct.toFixed(2)}%
                    </span>
                    <div
                      className="h-1.5 rounded-full mt-1"
                      style={{
                        width: `${Math.max(h.pct * 4, 20)}px`,
                        background: sector.color,
                        opacity: 0.4,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-6 text-[var(--color-text-muted)] text-sm bg-gray-50 rounded-xl">
            <FaChartPie className="mx-auto mb-2 text-xl opacity-40" />
            <p>נתוני אחזקות אינם זמינים</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SectorRotationPage() {
  const [sectors, setSectors] = useState<SectorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fetchedAt, setFetchedAt] = useState<number | null>(null);
  const [selected, setSelected] = useState<SectorData | null>(null);
  const [sortKey, setSortKey] = useState<keyof SectorData>('perfMonth');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [showMethodology, setShowMethodology] = useState(false);
  const [, setTick] = useState(0); // for live "time since" update

  // Live clock for "updated X min ago"
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 30_000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = useCallback(async (force = false) => {
    if (force) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch(`/api/sector-data${force ? '?refresh=1' : ''}`);
      const json = await res.json();
      setSectors(json.data || []);
      setFetchedAt(json.fetchedAt || Date.now());
    } catch (err) {
      console.error('Failed to fetch sector data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  // Derived data
  const sorted = useMemo(
    () =>
      [...sectors].sort((a, b) => {
        const av = a[sortKey] as number;
        const bv = b[sortKey] as number;
        return sortDir === 'desc' ? bv - av : av - bv;
      }),
    [sectors, sortKey, sortDir]
  );

  const top3 = useMemo(
    () => [...sectors].sort((a, b) => b.perfMonth - a.perfMonth).slice(0, 3),
    [sectors]
  );
  const bottom3 = useMemo(
    () => [...sectors].sort((a, b) => a.perfMonth - b.perfMonth).slice(0, 3),
    [sectors]
  );
  const avgMonth = useMemo(
    () => sectors.reduce((s, d) => s + d.perfMonth, 0) / (sectors.length || 1),
    [sectors]
  );

  const barData = useMemo(
    () =>
      [...sectors]
        .sort((a, b) => b.perfMonth - a.perfMonth)
        .map((s) => ({ symbol: s.symbol, חודשי: s.perfMonth, שבועי: s.perfWeek, color: s.color })),
    [sectors]
  );

  const scatterData = useMemo(
    () => sectors.map((s) => ({ ...s, x: s.perfMonth, y: s.perfWeek, z: 100 })),
    [sectors]
  );

  // ── Flow Score Calculation ──────────────────────────────────────────────────
  // Logic:
  //   relativeMonth  = how much this sector outperforms the peer average (monthly)
  //   expectedWeek   = perfMonth / 4.33  (linear weekly rate if pace is constant)
  //   momentum       = perfWeek - expectedWeek  (positive = accelerating, negative = decelerating)
  //   flowScore      = relativeMonth*0.4 + momentum*0.6
  // A positive flowScore signals money flowing IN; negative = money flowing OUT.
  const flowSectors = useMemo(() => {
    if (!sectors.length) return [];
    const avgM = sectors.reduce((s, d) => s + d.perfMonth, 0) / sectors.length;
    return sectors
      .map((s) => {
        const relativeMonth = s.perfMonth - avgM;
        const expectedWeek = s.perfMonth / 4.33;
        const momentum = s.perfWeek - expectedWeek;
        const flowScore = relativeMonth * 0.4 + momentum * 0.6;

        // Human-readable driver label
        let driver = '';
        if (flowScore > 0) {
          if (relativeMonth > 0.5 && momentum > 0.3) driver = 'מוביל ומאיץ';
          else if (relativeMonth > 0.5) driver = 'מוביל — קצב מתמתן';
          else driver = 'מאיץ — קצב עולה';
        } else {
          if (relativeMonth < -0.5 && momentum < -0.3) driver = 'מפגר ומאט';
          else if (relativeMonth < -0.5) driver = 'מפגר — קצב מתייצב';
          else driver = 'מאט — איבוד קצב';
        }

        return { ...s, flowScore, relativeMonth, momentum, driver };
      })
      .sort((a, b) => b.flowScore - a.flowScore);
  }, [sectors]);

  // Column sort helper
  const handleSort = (key: keyof SectorData) => {
    if (sortKey === key) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ col }: { col: keyof SectorData }) =>
    sortKey === col ? (
      <span className="text-[var(--color-primary)]">{sortDir === 'desc' ? ' ↓' : ' ↑'}</span>
    ) : (
      <span className="opacity-20"> ↕</span>
    );

  return (
    <>
      <Header />

      {/* ── Detail panel overlay ── */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <DetailPanel sector={selected} onClose={() => setSelected(null)} />
          </>
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#0a0a2e] via-[#1a1060] to-[#2d1b8e]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/4 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-white/4 translate-y-1/2 -translate-x-1/4 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,_rgba(99,102,241,0.25)_0%,_transparent_65%)] pointer-events-none" />

        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center text-white"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-5 py-2 rounded-full mb-6 text-sm font-semibold"
            >
              <FaChartPie className="text-indigo-300" />
              <span>ניתוח שוק מתקדם</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-5 font-[family-name:var(--font-rubik)] leading-tight"
            >
              סבב{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-indigo-300">סקטוריאלי</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-indigo-400/20 rounded-full -z-0" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              ראה לאן הכסף נע בין סקטורי ה-S&P 500 — בזמן אמת
            </motion.p>

            {/* Status bar */}
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 mt-8">
              {fetchedAt && (
                <span className="text-sm text-white/60">
                  עודכן {timeSince(fetchedAt)}
                </span>
              )}
              <button
                onClick={() => fetchData(true)}
                disabled={refreshing || loading}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all disabled:opacity-50"
              >
                <FaSync className={refreshing ? 'animate-spin' : ''} />
                {refreshing ? 'מרענן...' : 'רענן נתונים'}
              </button>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <section className="py-12 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
        <Container className="max-w-7xl">

          {/* ── Money Flow Analysis ── */}
          {!loading && flowSectors.length > 0 && (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="mb-10"
            >
              {/* Section header */}
              <motion.div variants={fadeInUp} className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <FaExchangeAlt className="text-indigo-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                      לאן הכסף זורם?
                    </h2>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      ניתוח זרימת הון בין סקטורי ה-S&P 500
                    </p>
                  </div>
                </div>
                {/* Methodology toggle button */}
                <button
                  onClick={() => setShowMethodology((v) => !v)}
                  className="flex items-center gap-1.5 text-xs text-[var(--color-primary)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] px-3 py-1.5 rounded-lg transition-colors"
                >
                  <FaInfoCircle />
                  <span>כיצד מחושב?</span>
                </button>
              </motion.div>

              {/* Methodology explanation */}
              <AnimatePresence>
                {showMethodology && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mb-5"
                  >
                    <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 text-sm">
                      <p className="font-bold text-indigo-800 mb-3">📐 מתודולוגיה — ציון זרימת כסף</p>
                      <div className="space-y-2 text-indigo-700">
                        <p>
                          <strong>ציון הזרימה</strong> מחושב משני גורמים לכל סקטור:
                        </p>
                        <div className="bg-white/70 rounded-xl p-3 font-mono text-xs space-y-1">
                          <p>ביצוע יחסי = Perf Month שלך − ממוצע כלל הסקטורים</p>
                          <p>קצב צפוי   = Perf Month ÷ 4.33 &nbsp;(קצב שבועי לינארי)</p>
                          <p>מומנטום    = Perf Week − קצב צפוי &nbsp;(האם מאיץ?)</p>
                          <p className="border-t border-indigo-100 pt-1 font-bold">
                            ציון זרימה = ביצוע יחסי × 0.4 + מומנטום × 0.6
                          </p>
                        </div>
                        <p className="text-xs">
                          <strong>ציון חיובי</strong> = הסקטור מוביל את עמיתיו ומאיץ → כסף זורם פנימה.{' '}
                          <strong>ציון שלילי</strong> = הסקטור מפגר ומאט → כסף זורם החוצה.
                        </p>
                        <p className="text-xs text-indigo-500">
                          * המומנטום מקבל משקל גבוה יותר (60%) כי הוא מצביע על כיוון עתידי — לא רק על מה שכבר קרה.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Flow grid: inflow (left in RTL) ←→ outflow (right in RTL) */}
              <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 items-start">

                {/* INFLOW — top flowScore sectors */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <FaFire className="text-emerald-500 text-lg" />
                    <span className="font-bold text-emerald-700">כסף נכנס — סקטורים מובילים</span>
                  </div>
                  {flowSectors.slice(0, 4).map((s) => (
                    <motion.button
                      key={s.symbol}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelected(s)}
                      className="w-full text-right bg-white border-2 border-emerald-200 hover:border-emerald-400 rounded-2xl p-4 transition-all shadow-sm hover:shadow-md"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex flex-col gap-1">
                          {/* Flow score badge */}
                          <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full w-fit">
                            ציון: {s.flowScore > 0 ? '+' : ''}{s.flowScore.toFixed(2)}
                          </span>
                          <span className="text-xs text-emerald-600 font-semibold">{s.driver}</span>
                        </div>
                        <div className="text-right">
                          <span
                            className="text-sm font-bold px-2 py-0.5 rounded-lg text-white"
                            style={{ background: s.color }}
                          >
                            {s.symbol}
                          </span>
                          <p className="text-xs text-[var(--color-text-muted)] mt-1">{s.name}</p>
                        </div>
                      </div>
                      {/* Mini stats row */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-1">
                        <div className="text-center">
                          <p className="text-xs text-[var(--color-text-muted)]">חודשי</p>
                          <PerfBadge value={s.perfMonth} size="sm" />
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-[var(--color-text-muted)]">שבועי</p>
                          <PerfBadge value={s.perfWeek} size="sm" />
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-[var(--color-text-muted)]">מומנטום</p>
                          <span className={`text-xs font-bold ${s.momentum >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {s.momentum >= 0 ? '↑ מאיץ' : '↓ מאט'}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Center divider with flow arrow */}
                <div className="hidden lg:flex flex-col items-center justify-start pt-10 gap-3 px-2">
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-emerald-200 via-gray-200 to-red-200 rounded-full min-h-[200px]" />
                  <div className="bg-white border-2 border-gray-200 rounded-full w-12 h-12 flex items-center justify-center shadow-sm">
                    <FaExchangeAlt className="text-gray-400 text-lg" />
                  </div>
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-red-200 via-gray-200 to-emerald-200 rounded-full min-h-[200px]" />
                </div>

                {/* OUTFLOW — bottom flowScore sectors */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-1">
                    <FaSnowflake className="text-red-400 text-lg" />
                    <span className="font-bold text-red-600">כסף יוצא — סקטורים מפגרים</span>
                  </div>
                  {flowSectors.slice(-4).reverse().map((s) => (
                    <motion.button
                      key={s.symbol}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelected(s)}
                      className="w-full text-right bg-white border-2 border-red-200 hover:border-red-400 rounded-2xl p-4 transition-all shadow-sm hover:shadow-md"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full w-fit">
                            ציון: {s.flowScore.toFixed(2)}
                          </span>
                          <span className="text-xs text-red-600 font-semibold">{s.driver}</span>
                        </div>
                        <div className="text-right">
                          <span
                            className="text-sm font-bold px-2 py-0.5 rounded-lg text-white"
                            style={{ background: s.color }}
                          >
                            {s.symbol}
                          </span>
                          <p className="text-xs text-[var(--color-text-muted)] mt-1">{s.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-1">
                        <div className="text-center">
                          <p className="text-xs text-[var(--color-text-muted)]">חודשי</p>
                          <PerfBadge value={s.perfMonth} size="sm" />
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-[var(--color-text-muted)]">שבועי</p>
                          <PerfBadge value={s.perfWeek} size="sm" />
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-[var(--color-text-muted)]">מומנטום</p>
                          <span className={`text-xs font-bold ${s.momentum >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {s.momentum >= 0 ? '↑ מאיץ' : '↓ מאט'}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Neutral sectors strip */}
              {flowSectors.slice(4, -4).length > 0 && (
                <motion.div variants={fadeInUp} className="mt-4 bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs font-semibold text-[var(--color-text-muted)] mb-3">סקטורים ניטרליים</p>
                  <div className="flex flex-wrap gap-2">
                    {flowSectors.slice(4, -4).map((s) => (
                      <button
                        key={s.symbol}
                        onClick={() => setSelected(s)}
                        className="flex items-center gap-2 bg-white border border-gray-200 hover:border-gray-400 rounded-xl px-3 py-2 text-sm transition-colors"
                      >
                        <span className="font-bold" style={{ color: s.color }}>{s.symbol}</span>
                        <span className="text-[var(--color-text-secondary)]">{s.name}</span>
                        <PerfBadge value={s.perfMonth} size="sm" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Average strip */}
              <motion.div variants={fadeInUp} className="mt-4 bg-white rounded-2xl border border-gray-100 px-5 py-3 flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  ממוצע כלל הסקטורים (Perf Month)
                </span>
                <div className="flex items-center gap-4">
                  <span className={`text-xl font-bold font-[family-name:var(--font-rubik)] ${avgMonth >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {fmtPct(avgMonth)}
                  </span>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    מבוסס על {sectors.length} סקטורים
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── Top / Avg / Bottom Strip ── */}
          {!loading && sectors.length > 0 && (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
            >
              {/* Top 3 — green */}
              <motion.div
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FaFire className="text-emerald-500" />
                  <span className="text-sm font-bold text-emerald-700">מובילים — כסף נכנס</span>
                </div>
                <div className="space-y-2">
                  {top3.map((s) => (
                    <button
                      key={s.symbol}
                      onClick={() => setSelected(s)}
                      className="w-full flex items-center justify-between hover:bg-emerald-50 rounded-xl px-2 py-1.5 transition-colors text-right"
                    >
                      <PerfBadge value={s.perfMonth} size="sm" />
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[var(--color-text-secondary)]">{s.name}</span>
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 rounded text-white"
                          style={{ background: s.color }}
                        >
                          {s.symbol}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Center — market avg */}
              <motion.div
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col items-center justify-center text-center"
              >
                <span className="text-xs text-[var(--color-text-muted)] mb-1">ממוצע שוק חודשי</span>
                <span
                  className={`text-3xl font-bold font-[family-name:var(--font-rubik)] ${
                    avgMonth >= 0 ? 'text-emerald-600' : 'text-red-500'
                  }`}
                >
                  {fmtPct(avgMonth)}
                </span>
                <span className="text-xs text-[var(--color-text-muted)] mt-2">
                  {sectors.length} סקטורים
                </span>
              </motion.div>

              {/* Bottom 3 — red */}
              <motion.div
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-sm border border-red-100 p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FaSnowflake className="text-red-400" />
                  <span className="text-sm font-bold text-red-600">מפגרים — כסף יוצא</span>
                </div>
                <div className="space-y-2">
                  {bottom3.map((s) => (
                    <button
                      key={s.symbol}
                      onClick={() => setSelected(s)}
                      className="w-full flex items-center justify-between hover:bg-red-50 rounded-xl px-2 py-1.5 transition-colors text-right"
                    >
                      <PerfBadge value={s.perfMonth} size="sm" />
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[var(--color-text-secondary)]">{s.name}</span>
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 rounded text-white"
                          style={{ background: s.color }}
                        >
                          {s.symbol}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── Heat Map ── */}
          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                מפת חום — ביצועי חודש
              </h2>
              <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] px-3 py-1 rounded-full">
                לחץ על סקטור לפרטים
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 11 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {sectors.map((s) => (
                  <SectorTile
                    key={s.symbol}
                    sector={s}
                    selected={selected?.symbol === s.symbol}
                    onClick={() => setSelected(selected?.symbol === s.symbol ? null : s)}
                  />
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Bar Chart ── */}
          {!loading && barData.length > 0 && (
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 mb-10"
            >
              <h2 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] mb-5">
                השוואת ביצועים — שבועי מול חודשי
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="symbol" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis
                    tickFormatter={(v) => v.toFixed(1) + '%'}
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    tickLine={false}
                    axisLine={false}
                    width={52}
                  />
                  <Tooltip content={<BarTooltip />} />
                  <ReferenceLine y={0} stroke="#cbd5e1" strokeWidth={1.5} />
                  <Bar dataKey="שבועי" fill="#6366f1" radius={[3, 3, 0, 0]} maxBarSize={22} />
                  <Bar dataKey="חודשי" fill="#10b981" radius={[3, 3, 0, 0]} maxBarSize={22} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-6 justify-center mt-2 text-xs text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" /> שבועי</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" /> חודשי</span>
              </div>
            </motion.div>
          )}

          {/* ── Scatter Plot ── */}
          {!loading && scatterData.length > 0 && (
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 mb-10"
            >
              <h2 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] mb-1">
                מפת הסבב הסקטוריאלי
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] mb-5">
                ציר X = ביצוע חודשי · ציר Y = ביצוע שבועי
              </p>

              {/* Quadrant labels */}
              <div className="relative">
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none rounded-xl overflow-hidden" style={{ top: 8, bottom: 52 }}>
                  <div className="bg-red-50/60 flex items-center justify-center">
                    <span className="text-xs font-semibold text-red-400 opacity-60">פיגור</span>
                  </div>
                  <div className="bg-blue-50/60 flex items-center justify-center">
                    <span className="text-xs font-semibold text-blue-500 opacity-60">מתחזק</span>
                  </div>
                  <div className="bg-amber-50/60 flex items-center justify-center">
                    <span className="text-xs font-semibold text-amber-500 opacity-60">מאבד מומנטום</span>
                  </div>
                  <div className="bg-emerald-50/60 flex items-center justify-center">
                    <span className="text-xs font-semibold text-emerald-600 opacity-60">מוביל</span>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={360}>
                  <ScatterChart margin={{ top: 10, right: 30, left: 10, bottom: 50 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      type="number"
                      dataKey="x"
                      name="Perf Month"
                      tickFormatter={(v) => v.toFixed(1) + '%'}
                      tick={{ fontSize: 11, fill: '#94a3b8' }}
                      tickLine={false}
                      axisLine={{ stroke: '#cbd5e1' }}
                      label={{ value: 'ביצוע חודשי', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#94a3b8' }}
                    />
                    <YAxis
                      type="number"
                      dataKey="y"
                      name="Perf Week"
                      tickFormatter={(v) => v.toFixed(1) + '%'}
                      tick={{ fontSize: 11, fill: '#94a3b8' }}
                      tickLine={false}
                      axisLine={{ stroke: '#cbd5e1' }}
                      width={52}
                    />
                    <ZAxis type="number" dataKey="z" range={[60, 60]} />
                    <Tooltip content={<ScatterTooltip />} />
                    <ReferenceLine x={0} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 3" />
                    <ReferenceLine y={0} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 3" />
                    <Scatter data={scatterData} isAnimationActive={true}>
                      {scatterData.map((entry) => (
                        <Cell
                          key={entry.symbol}
                          fill={entry.color}
                          stroke="white"
                          strokeWidth={2}
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelected(sectors.find((s) => s.symbol === entry.symbol) || null)}
                        />
                      ))}
                      <LabelList
                        dataKey="symbol"
                        position="top"
                        style={{ fontSize: '10px', fontWeight: 700, fill: '#475569' }}
                      />
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {/* ── Full Table ── */}
          {!loading && sorted.length > 0 && (
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                  טבלת סקטורים מלאה
                </h2>
                <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] px-3 py-1 rounded-full">
                  לחץ כותרת עמודה למיון
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[var(--color-bg-secondary)]">
                      {[
                        { label: 'סקטור', key: 'name' as keyof SectorData },
                        { label: 'מחיר', key: 'price' as keyof SectorData },
                        { label: 'שינוי יומי', key: 'changePct' as keyof SectorData },
                        { label: 'שבועי', key: 'perfWeek' as keyof SectorData },
                        { label: 'חודשי', key: 'perfMonth' as keyof SectorData },
                        { label: 'רבעוני', key: 'perfQuarter' as keyof SectorData },
                        { label: 'YTD', key: 'perfYTD' as keyof SectorData },
                        { label: 'שנה', key: 'perfYear' as keyof SectorData },
                      ].map(({ label, key }) => (
                        <th
                          key={key as string}
                          onClick={() => handleSort(key)}
                          className="px-4 py-3 text-right text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide cursor-pointer hover:text-[var(--color-primary)] transition-colors select-none whitespace-nowrap"
                        >
                          {label}
                          <SortIcon col={key} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.map((s, i) => (
                      <tr
                        key={s.symbol}
                        onClick={() => setSelected(selected?.symbol === s.symbol ? null : s)}
                        className={`border-t border-gray-50 hover:bg-indigo-50/30 cursor-pointer transition-colors ${
                          i % 2 === 0 ? 'bg-white' : 'bg-[var(--color-bg-secondary)]/30'
                        } ${selected?.symbol === s.symbol ? 'bg-indigo-50' : ''}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-8 rounded-full flex-shrink-0"
                              style={{ background: s.color }}
                            />
                            <div>
                              <p className="font-bold text-[var(--color-text-primary)]">{s.symbol}</p>
                              <p className="text-xs text-[var(--color-text-muted)]">{s.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold text-[var(--color-text-primary)]">
                          {fmtPrice(s.price)}
                        </td>
                        {[s.changePct, s.perfWeek, s.perfMonth, s.perfQuarter, s.perfYTD, s.perfYear].map(
                          (v, idx) => (
                            <td key={idx} className="px-4 py-3">
                              <span
                                className="inline-block px-2 py-0.5 rounded-lg text-xs font-bold"
                                style={{
                                  background: perfToColor(v, 0.2),
                                  color: v >= 0 ? '#166534' : '#991b1b',
                                }}
                              >
                                {fmtPct(v)}
                              </span>
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Loading full-page */}
          {loading && (
            <div className="text-center py-20 text-[var(--color-text-muted)]">
              <FaSync className="animate-spin text-3xl mx-auto mb-4 text-indigo-400" />
              <p className="text-lg font-medium">טוען נתוני סקטורים מ-Finviz...</p>
              <p className="text-sm mt-1">עשוי לקחת מספר שניות בטעינה ראשונה</p>
            </div>
          )}

          <p className="text-center text-xs text-[var(--color-text-muted)] mt-8 max-w-2xl mx-auto leading-relaxed">
            * הנתונים נשלפים מ-Finviz ומעודכנים כל 30 דקות. אינם מהווים ייעוץ השקעות.
          </p>
        </Container>
      </section>

      <Footer />
    </>
  );
}
