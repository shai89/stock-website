'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaChartLine,
  FaTrophy,
  FaPiggyBank,
  FaCoins,
  FaWallet,
  FaChevronDown,
  FaChevronUp,
  FaCalculator,
  FaInfoCircle,
} from 'react-icons/fa';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
} from 'recharts';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';

// ─── Utilities ────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  '₪' + Math.round(n).toLocaleString('he-IL');

const fmtShort = (n: number) => {
  if (n >= 1_000_000) return '₪' + (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return '₪' + (n / 1_000).toFixed(0) + 'K';
  return '₪' + n.toFixed(0);
};

// ─── Calculation ──────────────────────────────────────────────────────────────

interface YearData {
  year: number;
  totalValue: number;
  totalDeposits: number;
  profit: number;
  annualReturn: number;
  annualDeposit: number;
}

function calculate(
  principal: number,
  monthly: number,
  annualRate: number,
  years: number,
  feeRate: number
): YearData[] {
  const effectiveMonthlyRate = (annualRate - feeRate) / 100 / 12;
  const startYear = new Date().getFullYear();
  const result: YearData[] = [];
  let value = principal;
  let prevValue = principal;

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      value = value * (1 + effectiveMonthlyRate) + monthly;
    }
    const totalDeposits = principal + monthly * 12 * y;
    const annualReturn = value - prevValue - monthly * 12;
    result.push({
      year: startYear + y - 1,
      totalValue: Math.round(value),
      totalDeposits: Math.round(totalDeposits),
      profit: Math.round(value - totalDeposits),
      annualReturn: Math.round(annualReturn),
      annualDeposit: monthly * 12,
    });
    prevValue = value;
  }
  return result;
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1e293b] rounded-xl shadow-2xl p-3 text-white text-sm min-w-[170px]">
      <p className="font-bold mb-2 text-center border-b border-white/20 pb-2">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-4 py-0.5">
          <span style={{ color: entry.color }} className="font-medium">{entry.name}</span>
          <span className="font-bold">{fmtShort(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  gradient,
  icon: Icon,
  sub,
}: {
  label: string;
  value: string;
  gradient: string;
  icon: React.ElementType;
  sub?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 ${gradient}`}>
      <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-white/10" />
      <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-white/5" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-white/80 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white font-[family-name:var(--font-rubik)] tracking-tight leading-tight">
            {value}
          </p>
          {sub && <p className="text-xs text-white/60 mt-1">{sub}</p>}
        </div>
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white text-lg flex-shrink-0">
          <Icon />
        </div>
      </div>
    </div>
  );
}

// ─── Slider Field ─────────────────────────────────────────────────────────────

function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  const [focused, setFocused] = useState(false);
  const pct = ((value - min) / (max - min)) * 100;

  const displayValue = focused
    ? String(value)
    : value >= 1000
    ? value.toLocaleString('he-IL')
    : String(value);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <label className="text-sm font-semibold text-[var(--color-text-primary)]">{label}</label>
          {hint && (
            <span title={hint} className="text-[var(--color-text-muted)] cursor-help">
              <FaInfoCircle className="text-xs" />
            </span>
          )}
        </div>
        <div className="flex items-center gap-0.5 bg-[var(--color-accent)] border border-[var(--color-accent-dark)] rounded-xl px-3 py-1.5 min-w-[90px] justify-center">
          {prefix && (
            <span className="text-xs font-bold text-[var(--color-primary)]">{prefix}</span>
          )}
          <input
            dir="ltr"
            type="text"
            inputMode="numeric"
            value={displayValue}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => {
              const raw = e.target.value.replace(/,/g, '').replace(/[^\d.]/g, '');
              const v = parseFloat(raw);
              if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v)));
            }}
            className="w-14 bg-transparent text-[var(--color-text-primary)] font-bold text-sm text-center outline-none"
          />
          {suffix && (
            <span className="text-xs font-bold text-[var(--color-primary)]">{suffix}</span>
          )}
        </div>
      </div>

      <input
        dir="ltr"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 appearance-none rounded-full cursor-pointer"
        style={{
          accentColor: 'var(--color-primary)',
          background: `linear-gradient(to right, var(--color-primary) ${pct}%, #e2e8f0 ${pct}%)`,
        }}
      />

      <div className="flex justify-between mt-1">
        <span className="text-xs text-[var(--color-text-muted)]">
          {prefix}{min.toLocaleString('he-IL')}{suffix}
        </span>
        <span className="text-xs text-[var(--color-text-muted)]">
          {prefix}{max.toLocaleString('he-IL')}{suffix}
        </span>
      </div>
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressBar({ label, value, total, color }: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-[var(--color-text-secondary)]">{label}</span>
        <span className="font-semibold text-[var(--color-text-primary)]">{fmt(value)}</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function CompoundCalculatorPage() {
  const [principal, setPrincipal] = useState(10_000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(25);
  const [feeEnabled, setFeeEnabled] = useState(false);
  const [feeRate, setFeeRate] = useState(0.5);
  const [showAllRows, setShowAllRows] = useState(false);

  const data = useMemo(
    () => calculate(principal, monthly, rate, years, feeEnabled ? feeRate : 0),
    [principal, monthly, rate, years, feeEnabled, feeRate]
  );

  const last = data[data.length - 1];
  const totalValue = last?.totalValue ?? 0;
  const totalDeposits = last?.totalDeposits ?? 0;
  const totalProfit = totalValue - totalDeposits;
  const multiplier = totalDeposits > 0 ? totalValue / totalDeposits : 0;
  const profitPct = totalDeposits > 0 ? ((totalProfit / totalDeposits) * 100) : 0;

  const chartData = data.map((d) => ({
    name: String(d.year),
    'שווי תיק': d.totalValue,
    'סך הפקדות': d.totalDeposits,
  }));

  const visibleRows = showAllRows ? data : data.slice(0, 10);

  return (
    <>
      <Header />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#003d99] via-[var(--color-primary)] to-[#4d94ff]">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 pointer-events-none" />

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
              <FaCalculator className="text-yellow-300" />
              <span>כלי השקעות חינמי</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-5 font-[family-name:var(--font-rubik)] leading-tight"
            >
              מחשבון{' '}
              <span className="relative">
                <span className="relative z-10 text-yellow-300">ריבית דריבית</span>
                <span className="absolute bottom-0 left-0 right-0 h-3 bg-yellow-400/20 rounded-full -z-0" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed"
            >
              גלה את הכוח המדהים של ריבית דריבית — ראה כיצד השקעות קטנות הופכות להון עצום לאורך זמן
            </motion.p>

            {/* Quick stats */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-8 mt-10"
            >
              {[
                { label: 'שווי סופי', value: fmt(totalValue) },
                { label: `רווח ב-${years} שנים`, value: fmt(totalProfit) },
                { label: 'גידול', value: `×${multiplier.toFixed(1)}` },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold font-[family-name:var(--font-rubik)] text-yellow-300">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ── Calculator ── */}
      <section className="py-14 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
        <Container className="max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-8 items-start">

            {/* ── Form Panel ── */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-7 sticky top-24">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center text-white">
                    <FaCalculator />
                  </div>
                  <h2 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                    פרמטרי ההשקעה
                  </h2>
                </div>

                <div className="space-y-7">
                  <SliderField
                    label="סכום השקעה ראשוני"
                    value={principal}
                    onChange={setPrincipal}
                    min={0}
                    max={500_000}
                    step={1_000}
                    prefix="₪"
                    hint="הסכום שאתה מתחיל איתו"
                  />
                  <SliderField
                    label="הפקדה חודשית"
                    value={monthly}
                    onChange={setMonthly}
                    min={0}
                    max={20_000}
                    step={100}
                    prefix="₪"
                    hint="כמה תפקיד בכל חודש"
                  />
                  <SliderField
                    label="תשואה שנתית ממוצעת"
                    value={rate}
                    onChange={setRate}
                    min={1}
                    max={100}
                    step={0.5}
                    suffix="%"
                    hint="ממוצע S&P500 הוא כ-10% לשנה"
                  />
                  <SliderField
                    label="מספר שנות השקעה"
                    value={years}
                    onChange={setYears}
                    min={1}
                    max={50}
                    step={1}
                    suffix=" שנ׳"
                  />

                  {/* Management Fee Toggle */}
                  <div className="border-t border-gray-100 pt-5">
                    <label className="flex items-center gap-3 cursor-pointer select-none group">
                      {/* Toggle switch */}
                      <div className="relative flex-shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={feeEnabled}
                          onChange={(e) => setFeeEnabled(e.target.checked)}
                        />
                        <div
                          className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                            feeEnabled ? 'bg-[var(--color-primary)]' : 'bg-gray-200'
                          }`}
                        />
                        <div
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all duration-300 ${
                            feeEnabled ? 'right-1' : 'right-7'
                          }`}
                        />
                      </div>
                      <span className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                        הוסף דמי ניהול
                      </span>
                    </label>

                    <AnimatePresence>
                      {feeEnabled && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="overflow-hidden"
                        >
                          <SliderField
                            label="דמי ניהול שנתיים"
                            value={feeRate}
                            onChange={setFeeRate}
                            min={0}
                            max={3}
                            step={0.1}
                            suffix="%"
                            hint="דמי ניהול מקטינים את התשואה האפקטיבית"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Info box */}
                <div className="mt-6 p-4 bg-[var(--color-accent)] rounded-2xl text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  <strong className="text-[var(--color-primary)]">💡 טיפ:</strong> ממוצע ה-S&P 500 הוא כ-10% תשואה שנתית לאורך 30 שנה. ריבית דריבית עובדת הכי טוב לאורך זמן ארוך.
                </div>
              </div>
            </motion.div>

            {/* ── Results Panel ── */}
            <div className="lg:col-span-3 space-y-6">

              {/* Stat Cards */}
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="grid grid-cols-2 gap-4"
              >
                <motion.div variants={fadeInUp}>
                  <StatCard
                    label={`שווי תיק בעוד ${years} שנים`}
                    value={fmt(totalValue)}
                    gradient="bg-gradient-to-br from-[#0052CC] to-[#003d99]"
                    icon={FaTrophy}
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <StatCard
                    label="סך רווח מריבית"
                    value={fmt(totalProfit)}
                    gradient="bg-gradient-to-br from-emerald-500 to-emerald-700"
                    icon={FaChartLine}
                    sub={`+${Math.round(profitPct).toLocaleString('he-IL')}% על ההפקדות`}
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <StatCard
                    label="סך הפקדות חודשיות"
                    value={fmt(totalDeposits - principal)}
                    gradient="bg-gradient-to-br from-violet-500 to-violet-700"
                    icon={FaWallet}
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <StatCard
                    label="השקעה ראשונית"
                    value={fmt(principal)}
                    gradient="bg-gradient-to-br from-amber-500 to-orange-600"
                    icon={FaPiggyBank}
                  />
                </motion.div>
              </motion.div>

              {/* Multiplier + Breakdown bar */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6"
              >
                <div className="flex items-center gap-5 mb-5">
                  <div className="text-5xl">🚀</div>
                  <div>
                    <p className="text-sm text-[var(--color-text-secondary)]">ההשקעה שלך תגדל פי</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-[var(--color-primary)] font-[family-name:var(--font-rubik)]">
                        {multiplier.toFixed(1)}
                      </span>
                      <span className="text-[var(--color-text-muted)] text-sm">מסך ההפקדות</span>
                    </div>
                  </div>
                  {feeEnabled && (
                    <div className="mr-auto text-sm bg-orange-50 border border-orange-200 rounded-xl px-3 py-2 text-orange-700 text-right">
                      <p className="font-semibold">עם דמי ניהול</p>
                      <p className="text-xs">תשואה אפקטיבית: {(rate - feeRate).toFixed(1)}%</p>
                    </div>
                  )}
                </div>

                {/* Composition bars */}
                <div className="space-y-3">
                  <ProgressBar
                    label="השקעה ראשונית"
                    value={principal}
                    total={totalValue}
                    color="bg-amber-400"
                  />
                  <ProgressBar
                    label="הפקדות חודשיות"
                    value={totalDeposits - principal}
                    total={totalValue}
                    color="bg-violet-500"
                  />
                  <ProgressBar
                    label="רווח ריבית דריבית"
                    value={totalProfit}
                    total={totalValue}
                    color="bg-gradient-to-r from-[var(--color-primary)] to-emerald-500"
                  />
                </div>
              </motion.div>

              {/* Chart */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6"
              >
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] mb-5">
                  התפתחות ההשקעה לאורך הזמן
                </h3>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0066FF" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#0066FF" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: '#94a3b8' }}
                      tickLine={false}
                      axisLine={false}
                      interval={Math.ceil(data.length / 6) - 1}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: '#94a3b8' }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={fmtShort}
                      width={62}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '13px', paddingTop: '12px' }}
                      formatter={(value) => (
                        <span style={{ color: '#475569' }}>{value}</span>
                      )}
                    />
                    <Area
                      type="monotone"
                      dataKey="סך הפקדות"
                      stroke="#10b981"
                      strokeWidth={2}
                      strokeDasharray="6 3"
                      fill="url(#gradGreen)"
                      dot={false}
                      activeDot={{ r: 5, fill: '#10b981' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="שווי תיק"
                      stroke="#0066FF"
                      strokeWidth={3}
                      fill="url(#gradBlue)"
                      dot={false}
                      activeDot={{ r: 6, fill: '#0066FF', strokeWidth: 2, stroke: '#fff' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          </div>

          {/* ── Yearly Table ── */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] flex items-center gap-2">
                <FaCoins className="text-[var(--color-primary)]" />
                פירוט שנתי
              </h3>
              <span className="text-sm text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] px-3 py-1 rounded-full">
                {data.length} שנים
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-[var(--color-bg-secondary)] to-white">
                    <th className="px-6 py-4 text-right text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide">
                      שנה
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide">
                      הפקדה שנתית
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide">
                      רווח שנתי
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide">
                      סה״כ חסכון
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row, i) => (
                    <motion.tr
                      key={row.year}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                      className={`border-t border-gray-50 hover:bg-blue-50/40 transition-colors group ${
                        i % 2 === 0 ? 'bg-white' : 'bg-[var(--color-bg-secondary)]/30'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className="font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                          {row.year}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[var(--color-text-secondary)]">
                        {fmt(row.annualDeposit)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-emerald-600">
                          +{fmt(row.annualReturn)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-[var(--color-primary)] text-base">
                          {fmt(row.totalValue)}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {data.length > 10 && (
              <div className="p-5 text-center border-t border-gray-100 bg-[var(--color-bg-secondary)]/30">
                <button
                  onClick={() => setShowAllRows(!showAllRows)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] px-5 py-2 rounded-xl"
                >
                  {showAllRows ? (
                    <>
                      <FaChevronUp className="text-xs" />
                      הצג פחות
                    </>
                  ) : (
                    <>
                      <FaChevronDown className="text-xs" />
                      הצג את כל {data.length} השנים
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>

          {/* Disclaimer */}
          <p className="text-center text-xs text-[var(--color-text-muted)] mt-6 max-w-2xl mx-auto leading-relaxed">
            * החישובים הם להמחשה בלבד ואינם מהווים ייעוץ השקעות. תשואות עבר אינן מבטיחות תשואות עתידיות.
          </p>
        </Container>
      </section>

      <Footer />
    </>
  );
}
