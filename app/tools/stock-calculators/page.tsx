'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FaChartBar,
  FaChartLine,
  FaDollarSign,
  FaBalanceScale,
  FaInfoCircle,
  FaStore,
  FaBook,
  FaCoins,
  FaSync,
  FaSearch,
} from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';

// ─── Utilities ────────────────────────────────────────────────────────────────

const fmtPct = (n: number, d = 2) => (isFinite(n) ? n.toFixed(d) + '%' : '—');
const fmtNum = (n: number, d = 2) => (isFinite(n) ? n.toFixed(d) : '—');
const fmtCurrency = (n: number, symbol = '₪') =>
  isFinite(n) && n !== 0
    ? symbol + Math.abs(Math.round(n)).toLocaleString('he-IL')
    : '—';

// ─── Shared: Input ────────────────────────────────────────────────────────────

function CalcInput({
  label,
  value,
  onChange,
  prefix,
  suffix,
  placeholder = '0',
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-semibold text-[var(--color-text-primary)]">
          {label}
        </label>
        {hint && (
          <span className="text-xs text-[var(--color-text-muted)] font-mono bg-gray-100 px-2 py-0.5 rounded">
            {hint}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:border-[var(--color-primary)] focus-within:shadow-[0_0_0_3px_rgba(0,102,255,0.1)] transition-all bg-white group">
        {prefix && (
          <span className="text-[var(--color-text-muted)] font-bold text-sm flex-shrink-0 group-focus-within:text-[var(--color-primary)] transition-colors">
            {prefix}
          </span>
        )}
        <input
          dir="ltr"
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 outline-none bg-transparent font-bold text-[var(--color-text-primary)] text-base text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none min-w-0"
        />
        {suffix && (
          <span className="text-[var(--color-text-muted)] font-bold text-sm flex-shrink-0 group-focus-within:text-[var(--color-primary)] transition-colors">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Shared: Result Card ──────────────────────────────────────────────────────

function ResultCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent: string;
}) {
  return (
    <motion.div
      key={value}
      initial={{ scale: 0.97, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25 }}
      className={`rounded-2xl border-2 p-5 text-center ${accent}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide opacity-60 mb-1.5">{label}</p>
      <p className="text-3xl font-bold font-[family-name:var(--font-rubik)]">{value}</p>
      {sub && <p className="text-xs mt-1.5 opacity-55">{sub}</p>}
    </motion.div>
  );
}

// ─── Shared: Badge ────────────────────────────────────────────────────────────

type BadgeColor = 'green' | 'yellow' | 'red' | 'blue' | 'gray';
function Badge({ label, color }: { label: string; color: BadgeColor }) {
  const map: Record<BadgeColor, string> = {
    green: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    yellow: 'bg-amber-100 text-amber-700 border-amber-300',
    red: 'bg-red-100 text-red-700 border-red-300',
    blue: 'bg-blue-100 text-blue-700 border-blue-300',
    gray: 'bg-gray-100 text-gray-500 border-gray-300',
  };
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${map[color]}`}
    >
      {label}
    </span>
  );
}

// ─── Shared: Empty State ──────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="flex items-center justify-center gap-2 py-8 text-[var(--color-text-muted)] text-sm">
      <FaInfoCircle className="text-xs" />
      <span>הזן ערכים כדי לחשב את התוצאה</span>
    </div>
  );
}

// ─── 1. CAGR Calculator ───────────────────────────────────────────────────────

function CagrCalculator() {
  const [vi, setVi] = useState('10000');
  const [vf, setVf] = useState('50000');
  const [n, setN] = useState('10');

  const result = useMemo(() => {
    const viN = parseFloat(vi);
    const vfN = parseFloat(vf);
    const nN = parseFloat(n);
    if (!viN || !vfN || !nN || viN <= 0 || vfN <= 0 || nN <= 0) return null;
    const cagr = (Math.pow(vfN / viN, 1 / nN) - 1) * 100;
    const totalReturn = ((vfN - viN) / viN) * 100;
    return { cagr, totalReturn };
  }, [vi, vf, n]);

  const getCagrBadge = (c: number): { label: string; color: BadgeColor } => {
    if (c < 0) return { label: 'הפסד', color: 'red' };
    if (c < 5) return { label: 'נמוך מהמדד', color: 'yellow' };
    if (c < 10) return { label: 'ממוצע', color: 'blue' };
    if (c < 20) return { label: 'טוב מאד', color: 'green' };
    return { label: 'מצוין', color: 'green' };
  };

  return (
    <div className="space-y-5">
      {/* Formula hint */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-3 flex items-center gap-3">
        <div className="text-blue-400 text-lg flex-shrink-0">𝑓</div>
        <p className="text-xs text-blue-700 font-mono">
          CAGR = (Vf ÷ Vi)<sup>1/n</sup> − 1
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CalcInput label="ערך התחלתי" value={vi} onChange={setVi} prefix="₪" placeholder="10,000" hint="Vi" />
        <CalcInput label="ערך סופי" value={vf} onChange={setVf} prefix="₪" placeholder="50,000" hint="Vf" />
        <CalcInput label="מספר שנים" value={n} onChange={setN} suffix="שנ׳" placeholder="10" hint="n" />
      </div>

      {result ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="CAGR — תשואה שנתית ממוצעת"
              value={fmtPct(result.cagr)}
              accent="bg-blue-50 border-blue-200 text-blue-800"
            />
            <ResultCard
              label="תשואה כוללת"
              value={fmtPct(result.totalReturn)}
              sub={`${fmtCurrency(parseFloat(vi))} ← ${fmtCurrency(parseFloat(vf))}`}
              accent="bg-violet-50 border-violet-200 text-violet-800"
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-[var(--color-text-secondary)]">פרשנות:</span>
            <Badge {...getCagrBadge(result.cagr)} />
            <span className="text-xs text-[var(--color-text-muted)]">
              ממוצע S&P 500 היסטורי ≈ 10% לשנה
            </span>
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

// ─── 2. Dividend Yield Calculator ─────────────────────────────────────────────

type DivFreq = 'annual' | 'quarterly' | 'monthly';

function DividendCalculator() {
  const [price, setPrice] = useState('150');
  const [divAmount, setDivAmount] = useState('4');
  const [freq, setFreq] = useState<DivFreq>('annual');

  const freqMultiplier: Record<DivFreq, number> = { annual: 1, quarterly: 4, monthly: 12 };
  const freqLabel: Record<DivFreq, string> = { annual: 'שנתי', quarterly: 'רבעוני', monthly: 'חודשי' };

  const result = useMemo(() => {
    const p = parseFloat(price);
    const d = parseFloat(divAmount) * freqMultiplier[freq];
    if (!p || !d || p <= 0 || d <= 0) return null;
    return { yieldPct: (d / p) * 100, annualDiv: d };
  }, [price, divAmount, freq]);

  const getDivBadge = (y: number): { label: string; color: BadgeColor } => {
    if (y < 1) return { label: 'נמוך מאד', color: 'gray' };
    if (y < 2) return { label: 'נמוך', color: 'yellow' };
    if (y < 4) return { label: 'ממוצע', color: 'blue' };
    if (y < 7) return { label: 'גבוה', color: 'green' };
    return { label: 'גבוה מאד — בדוק יציבות!', color: 'red' };
  };

  return (
    <div className="space-y-5">
      {/* Formula hint */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-5 py-3 flex items-center gap-3">
        <div className="text-emerald-400 text-lg flex-shrink-0">𝑓</div>
        <p className="text-xs text-emerald-700 font-mono">
          Dividend Yield = (Annual Dividend ÷ Stock Price) × 100
        </p>
      </div>

      {/* Frequency toggle */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
          הדיבידנד שהזנת הוא:
        </span>
        <div className="flex rounded-xl overflow-hidden border-2 border-gray-200 text-sm font-semibold">
          {(['annual', 'quarterly', 'monthly'] as DivFreq[]).map((f) => (
            <button
              key={f}
              onClick={() => setFreq(f)}
              className={`px-4 py-2 transition-colors ${
                freq === f
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
              }`}
            >
              {freqLabel[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CalcInput
          label="מחיר מניה"
          value={price}
          onChange={setPrice}
          prefix="$"
          placeholder="150"
          hint="Stock price"
        />
        <CalcInput
          label={`דיבידנד ${freqLabel[freq]} למניה`}
          value={divAmount}
          onChange={setDivAmount}
          prefix="$"
          placeholder="4"
          hint="Annual dividend per share"
        />
      </div>

      {result ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="תשואת דיבידנד"
              value={fmtPct(result.yieldPct)}
              accent="bg-emerald-50 border-emerald-200 text-emerald-800"
            />
            <ResultCard
              label="דיבידנד שנתי למניה"
              value={`$${result.annualDiv.toFixed(2)}`}
              sub={
                freq !== 'annual'
                  ? `$${parseFloat(divAmount).toFixed(2)} × ${freqMultiplier[freq]}`
                  : undefined
              }
              accent="bg-teal-50 border-teal-200 text-teal-800"
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-[var(--color-text-secondary)]">פרשנות:</span>
            <Badge {...getDivBadge(result.yieldPct)} />
            <span className="text-xs text-[var(--color-text-muted)]">
              ממוצע S&P 500 ≈ 1.3–1.7%
            </span>
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

// ─── 3. P/E & PEG Calculator ─────────────────────────────────────────────────

type EpsType = 'regular' | 'ttm' | 'forward';

function PePegCalculator() {
  const [price, setPrice] = useState('150');
  const [eps, setEps] = useState('10');
  const [growth, setGrowth] = useState('15');
  const [epsType, setEpsType] = useState<EpsType>('regular');

  const result = useMemo(() => {
    const p = parseFloat(price);
    const e = parseFloat(eps);
    const g = parseFloat(growth);
    if (!p || !e || p <= 0 || e === 0) return null;
    const pe = p / e;
    const peg = g > 0 ? pe / g : null;
    return { pe, peg };
  }, [price, eps, growth]);

  const getPeBadge = (pe: number): { label: string; color: BadgeColor } => {
    if (pe < 0) return { label: 'הפסדי', color: 'red' };
    if (pe < 10) return { label: 'זול מאד', color: 'green' };
    if (pe < 15) return { label: 'זול', color: 'green' };
    if (pe < 25) return { label: 'הוגן', color: 'blue' };
    if (pe < 40) return { label: 'יקר', color: 'yellow' };
    return { label: 'יקר מאד', color: 'red' };
  };

  const getPegBadge = (peg: number): { label: string; color: BadgeColor } => {
    if (peg < 0) return { label: 'הפסדי', color: 'red' };
    if (peg < 1) return { label: 'זול ביחס לצמיחה', color: 'green' };
    if (peg < 2) return { label: 'הוגן', color: 'blue' };
    return { label: 'יקר ביחס לצמיחה', color: 'red' };
  };

  const epsTypeConfig: Record<EpsType, { label: string; color: string; hint: string }> = {
    regular: { label: 'רגיל', color: 'bg-amber-500', hint: 'EPS רגיל' },
    ttm: { label: 'TTM', color: 'bg-blue-500', hint: 'Trailing 12M' },
    forward: { label: 'Forward', color: 'bg-violet-500', hint: 'צפי עתידי' },
  };

  return (
    <div className="space-y-5">
      {/* Formula hint */}
      <div className="bg-violet-50 border border-violet-100 rounded-2xl px-5 py-3 space-y-1">
        <p className="text-xs text-violet-700 font-mono">P/E = מחיר מניה ÷ EPS</p>
        <p className="text-xs text-violet-700 font-mono">PEG = P/E ÷ קצב צמיחה שנתי (%)</p>
      </div>

      {/* EPS type toggle */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm font-semibold text-[var(--color-text-secondary)]">סוג EPS:</span>
        <div className="flex rounded-xl overflow-hidden border-2 border-gray-200 text-sm font-semibold">
          {(['regular', 'ttm', 'forward'] as EpsType[]).map((type) => {
            const cfg = epsTypeConfig[type];
            return (
              <button
                key={type}
                onClick={() => setEpsType(type)}
                className={`px-5 py-2 transition-colors ${
                  epsType === type
                    ? `${cfg.color} text-white`
                    : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
                }`}
              >
                {cfg.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-[var(--color-text-muted)] italic">
          {epsTypeConfig[epsType].hint}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CalcInput
          label="מחיר מניה"
          value={price}
          onChange={setPrice}
          prefix="$"
          placeholder="150"
          hint="Stock price"
        />
        <CalcInput
          label={`EPS ${epsTypeConfig[epsType].label}`}
          value={eps}
          onChange={setEps}
          prefix="$"
          placeholder="10"
          hint="Earnings per share"
        />
        <CalcInput
          label="קצב צמיחה צפוי"
          value={growth}
          onChange={setGrowth}
          suffix="%"
          placeholder="15"
          hint="לחישוב PEG"
        />
      </div>

      {result ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label={`מכפיל רווח P/E (${epsTypeConfig[epsType].label})`}
              value={fmtNum(result.pe, 1) + 'x'}
              accent="bg-amber-50 border-amber-200 text-amber-800"
            />
            <ResultCard
              label="PEG Ratio"
              value={result.peg !== null ? fmtNum(result.peg, 2) : '—'}
              sub="P/E ÷ קצב צמיחה"
              accent="bg-violet-50 border-violet-200 text-violet-800"
            />
          </div>

          {/* Interpretation */}
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">P/E:</span>
              <Badge {...getPeBadge(result.pe)} />
              <span className="text-xs text-[var(--color-text-muted)]">
                ממוצע S&P 500 ≈ 22–25x
              </span>
            </div>
            {result.peg !== null && (
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-medium text-[var(--color-text-secondary)]">PEG:</span>
                <Badge {...getPegBadge(result.peg)} />
                <span className="text-xs text-[var(--color-text-muted)]">
                  PEG &lt; 1 = ערך טוב ביחס לצמיחה
                </span>
              </div>
            )}
          </div>

          {/* Math breakdown */}
          <div className="bg-[var(--color-bg-secondary)] rounded-xl p-4 text-center space-y-1.5">
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              P/E = ${price} ÷ ${eps} ={' '}
              <strong className="text-[var(--color-text-primary)]">{fmtNum(result.pe, 2)}x</strong>
            </p>
            {result.peg !== null && (
              <p className="text-xs text-[var(--color-text-muted)] font-mono">
                PEG = {fmtNum(result.pe, 2)} ÷ {growth}% ={' '}
                <strong className="text-[var(--color-text-primary)]">{fmtNum(result.peg, 3)}</strong>
              </p>
            )}
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

// ─── 4. P/S Calculator ────────────────────────────────────────────────────────

type ValuationType = 'regular' | 'ttm' | 'forward';

const valTypeConfig: Record<ValuationType, { label: string; color: string; hint: string }> = {
  regular: { label: 'רגיל', color: 'bg-amber-500', hint: 'שנתי רגיל' },
  ttm: { label: 'TTM', color: 'bg-blue-500', hint: 'Trailing 12M' },
  forward: { label: 'Forward', color: 'bg-violet-500', hint: 'צפי עתידי' },
};

function PsCalculator() {
  const [price, setPrice] = useState('150');
  const [revenue, setRevenue] = useState('50');
  const [valType, setValType] = useState<ValuationType>('regular');

  const revenueLabel: Record<ValuationType, string> = {
    regular: 'הכנסות שנתי למניה',
    ttm: 'הכנסות למניה — 12 חודשים אחרונים',
    forward: 'הכנסות עתידי מוערך למניה',
  };

  const result = useMemo(() => {
    const p = parseFloat(price);
    const r = parseFloat(revenue);
    if (!p || !r || p <= 0 || r <= 0) return null;
    return { ps: p / r };
  }, [price, revenue]);

  const getPsBadge = (ps: number): { label: string; color: BadgeColor } => {
    if (ps < 1) return { label: 'זול מאד', color: 'green' };
    if (ps < 3) return { label: 'זול', color: 'green' };
    if (ps < 7) return { label: 'הוגן', color: 'blue' };
    if (ps < 15) return { label: 'יקר', color: 'yellow' };
    return { label: 'יקר מאד', color: 'red' };
  };

  return (
    <div className="space-y-5">
      <div className="bg-orange-50 border border-orange-100 rounded-2xl px-5 py-3 flex items-center gap-3">
        <div className="text-orange-400 text-lg flex-shrink-0">𝑓</div>
        <p className="text-xs text-orange-700 font-mono">
          P/S = מחיר מניה ÷ הכנסות למניה
        </p>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm font-semibold text-[var(--color-text-secondary)]">סוג הכנסות:</span>
        <div className="flex rounded-xl overflow-hidden border-2 border-gray-200 text-sm font-semibold">
          {(['regular', 'ttm', 'forward'] as ValuationType[]).map((type) => {
            const cfg = valTypeConfig[type];
            return (
              <button
                key={type}
                onClick={() => setValType(type)}
                className={`px-5 py-2 transition-colors ${
                  valType === type
                    ? `${cfg.color} text-white`
                    : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
                }`}
              >
                {cfg.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-[var(--color-text-muted)] italic">
          {valTypeConfig[valType].hint}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CalcInput
          label="מחיר מניה"
          value={price}
          onChange={setPrice}
          prefix="$"
          placeholder="150"
          hint="Stock price"
        />
        <CalcInput
          label={revenueLabel[valType]}
          value={revenue}
          onChange={setRevenue}
          prefix="$"
          placeholder="50"
          hint="Revenue per share"
        />
      </div>

      {result ? (
        <div className="space-y-4">
          <ResultCard
            label={`מכפיל מכירות P/S (${valTypeConfig[valType].label})`}
            value={fmtNum(result.ps, 1) + 'x'}
            accent="bg-orange-50 border-orange-200 text-orange-800"
          />
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-[var(--color-text-secondary)]">פרשנות:</span>
            <Badge {...getPsBadge(result.ps)} />
            <span className="text-xs text-[var(--color-text-muted)]">
              ממוצע S&P 500 ≈ 2–3x
            </span>
          </div>
          <div className="bg-[var(--color-bg-secondary)] rounded-xl p-4 text-center">
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              P/S = ${price} ÷ ${revenue} ={' '}
              <strong className="text-[var(--color-text-primary)]">{fmtNum(result.ps, 2)}x</strong>
            </p>
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

// ─── 5. P/B Calculator ────────────────────────────────────────────────────────

function PbCalculator() {
  const [price, setPrice] = useState('150');
  const [bookValue, setBookValue] = useState('30');
  const [valType, setValType] = useState<ValuationType>('regular');

  const bookLabel: Record<ValuationType, string> = {
    regular: 'הון עצמי למניה',
    ttm: 'הון עצמי למניה — 12 חודשים אחרונים',
    forward: 'הון עצמי עתידי מוערך למניה',
  };

  const result = useMemo(() => {
    const p = parseFloat(price);
    const b = parseFloat(bookValue);
    if (!p || !b || p <= 0 || b === 0) return null;
    return { pb: p / b };
  }, [price, bookValue]);

  const getPbBadge = (pb: number): { label: string; color: BadgeColor } => {
    if (pb < 0) return { label: 'הון עצמי שלילי', color: 'red' };
    if (pb < 1) return { label: 'מתחת לשווי ספרים', color: 'green' };
    if (pb < 3) return { label: 'זול', color: 'green' };
    if (pb < 6) return { label: 'הוגן', color: 'blue' };
    if (pb < 12) return { label: 'יקר', color: 'yellow' };
    return { label: 'יקר מאד', color: 'red' };
  };

  return (
    <div className="space-y-5">
      <div className="bg-teal-50 border border-teal-100 rounded-2xl px-5 py-3 flex items-center gap-3">
        <div className="text-teal-400 text-lg flex-shrink-0">𝑓</div>
        <p className="text-xs text-teal-700 font-mono">
          P/B = מחיר מניה ÷ הון עצמי למניה
        </p>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm font-semibold text-[var(--color-text-secondary)]">סוג הון עצמי:</span>
        <div className="flex rounded-xl overflow-hidden border-2 border-gray-200 text-sm font-semibold">
          {(['regular', 'ttm', 'forward'] as ValuationType[]).map((type) => {
            const cfg = valTypeConfig[type];
            return (
              <button
                key={type}
                onClick={() => setValType(type)}
                className={`px-5 py-2 transition-colors ${
                  valType === type
                    ? `${cfg.color} text-white`
                    : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
                }`}
              >
                {cfg.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-[var(--color-text-muted)] italic">
          {valTypeConfig[valType].hint}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CalcInput
          label="מחיר מניה"
          value={price}
          onChange={setPrice}
          prefix="$"
          placeholder="150"
          hint="Stock price"
        />
        <CalcInput
          label={bookLabel[valType]}
          value={bookValue}
          onChange={setBookValue}
          prefix="$"
          placeholder="30"
          hint="Book value per share"
        />
      </div>

      {result ? (
        <div className="space-y-4">
          <ResultCard
            label={`מכפיל הון עצמי P/B (${valTypeConfig[valType].label})`}
            value={fmtNum(result.pb, 1) + 'x'}
            accent="bg-teal-50 border-teal-200 text-teal-800"
          />
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-[var(--color-text-secondary)]">פרשנות:</span>
            <Badge {...getPbBadge(result.pb)} />
            <span className="text-xs text-[var(--color-text-muted)]">
              ממוצע S&P 500 ≈ 4–5x
            </span>
          </div>
          <div className="bg-[var(--color-bg-secondary)] rounded-xl p-4 text-center">
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              P/B = ${price} ÷ ${bookValue} ={' '}
              <strong className="text-[var(--color-text-primary)]">{fmtNum(result.pb, 2)}x</strong>
            </p>
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

// ─── 6. Fair Value Calculator ─────────────────────────────────────────────────

type StockKind = 'value' | 'growth';

interface TickerResult {
  ticker: string;
  companyName: string;
  price: number;
  revenuePerShare: number;
  epsTtm: number;
  profitMargin: number;
  growthRate5Y: number;
  forwardPE: number;
  bookPerShare: number;
  missing: string[];
}

function FairValueCalculator() {
  // Ticker lookup
  const [tickerInput, setTickerInput] = useState('');
  const [fetching, setFetching] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [loadedTicker, setLoadedTicker] = useState<TickerResult | null>(null);

  // Calculator inputs — start empty, filled by lookup or manual entry
  const [stockKind, setStockKind] = useState<StockKind>('growth');
  const [revenue, setRevenue] = useState('');
  const [eps, setEps] = useState('');
  const [netMargin, setNetMargin] = useState('');
  const [growthRate, setGrowthRate] = useState('');
  const [forwardPE, setForwardPE] = useState('');
  const [discountRate, setDiscountRate] = useState('10');
  const [currentPrice, setCurrentPrice] = useState('');

  const years = stockKind === 'value' ? 10 : 5;

  const loadTicker = useCallback(async () => {
    const t = tickerInput.trim().toUpperCase();
    if (!t) return;
    setFetching(true);
    setFetchError(null);
    setLoadedTicker(null);
    try {
      const res = await fetch(`/api/stock-data?t=${encodeURIComponent(t)}`);
      const data = await res.json();
      if (!res.ok || data.error) {
        setFetchError(data.error || 'שגיאה בטעינה');
        return;
      }
      const d = data as TickerResult;
      setLoadedTicker(d);
      // Auto-fill fields (0 stays as "0" so user sees missing values)
      setRevenue(d.revenuePerShare > 0 ? d.revenuePerShare.toFixed(2) : '0');
      setEps(d.epsTtm > 0 ? d.epsTtm.toFixed(2) : '0');
      setNetMargin(d.profitMargin > 0 ? d.profitMargin.toFixed(2) : '0');
      setGrowthRate(d.growthRate5Y > 0 ? d.growthRate5Y.toFixed(2) : '0');
      setForwardPE(d.forwardPE > 0 ? d.forwardPE.toFixed(2) : '0');
      setCurrentPrice(d.price > 0 ? d.price.toFixed(2) : '');
    } catch {
      setFetchError('שגיאה בחיבור לשרת');
    } finally {
      setFetching(false);
    }
  }, [tickerInput]);

  const impliedMargin = useMemo(() => {
    const r = parseFloat(revenue);
    const e = parseFloat(eps);
    if (r > 0 && e > 0) return ((e / r) * 100).toFixed(1) + '%';
    return null;
  }, [revenue, eps]);

  const result = useMemo(() => {
    const rev = parseFloat(revenue);
    const margin = parseFloat(netMargin) / 100;
    const growth = parseFloat(growthRate) / 100;
    const pe = parseFloat(forwardPE);
    const discount = parseFloat(discountRate) / 100;

    if (!rev || !margin || !pe || !discount || rev <= 0 || margin <= 0 || pe <= 0 || discount <= 0)
      return null;

    const futureRevenue = rev * Math.pow(1 + growth, years);
    const futureEPS = futureRevenue * margin;
    const futurePrice = futureEPS * pe;
    const fairValue = futurePrice / Math.pow(1 + discount, years);

    const cp = parseFloat(currentPrice);
    const marginOfSafety = cp > 0 ? ((fairValue - cp) / fairValue) * 100 : null;

    return { futureRevenue, futureEPS, futurePrice, fairValue, marginOfSafety };
  }, [revenue, netMargin, growthRate, forwardPE, discountRate, currentPrice, years]);

  return (
    <div className="space-y-5">

      {/* ── Ticker Lookup ── */}
      <div className="bg-slate-900 rounded-2xl p-5 space-y-4">
        <p className="text-white/80 text-sm font-semibold">
          חיפוש טיקר — טען נתונים ישירות מ-Finviz
        </p>
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-white/10 border-2 border-white/20 focus-within:border-indigo-400 rounded-xl px-4 py-3 transition-all">
            <input
              dir="ltr"
              type="text"
              value={tickerInput}
              onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && loadTicker()}
              placeholder="MSFT"
              maxLength={10}
              className="flex-1 bg-transparent outline-none text-white font-bold text-lg tracking-widest placeholder:text-white/30"
            />
            {loadedTicker && (
              <span className="text-white/50 text-xs truncate max-w-[120px]">
                {loadedTicker.companyName}
              </span>
            )}
          </div>
          <button
            onClick={loadTicker}
            disabled={fetching || !tickerInput.trim()}
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-white font-bold px-5 py-3 rounded-xl transition-colors text-sm"
          >
            {fetching ? (
              <>
                <FaSync className="animate-spin text-xs" />
                <span>טוען...</span>
              </>
            ) : (
              <>
                <FaSearch className="text-xs" />
                <span>טען נתונים</span>
              </>
            )}
          </button>
        </div>

        {/* Error */}
        {fetchError && (
          <div className="bg-red-500/20 border border-red-400/40 rounded-xl px-4 py-2 text-red-300 text-sm">
            {fetchError}
          </div>
        )}

        {/* Success — show loaded fields + any missing */}
        {loadedTicker && !fetchError && (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'מחיר', value: `$${loadedTicker.price.toFixed(2)}`, ok: loadedTicker.price > 0 },
                { label: 'הכנסות/מניה', value: `$${loadedTicker.revenuePerShare.toFixed(2)}`, ok: loadedTicker.revenuePerShare > 0 },
                { label: 'EPS', value: `$${loadedTicker.epsTtm.toFixed(2)}`, ok: loadedTicker.epsTtm > 0 },
                { label: 'שולי רווח', value: `${loadedTicker.profitMargin.toFixed(1)}%`, ok: loadedTicker.profitMargin > 0 },
                { label: 'צמיחה 5Y', value: `${loadedTicker.growthRate5Y.toFixed(1)}%`, ok: loadedTicker.growthRate5Y > 0 },
                { label: 'Fwd P/E', value: `${loadedTicker.forwardPE.toFixed(1)}x`, ok: loadedTicker.forwardPE > 0 },
              ].map(({ label, value, ok }) => (
                <span
                  key={label}
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    ok
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}
                >
                  {label}: {ok ? value : '0 — חסר'}
                </span>
              ))}
            </div>
            {loadedTicker.missing.length > 0 && (
              <p className="text-amber-300 text-xs">
                ⚠ שדות חסרים מ-Finviz — הזן ידנית: {loadedTicker.missing.join(', ')}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Formula overview */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-5 py-4 space-y-1.5">
        <p className="text-xs font-bold text-indigo-800 mb-2">נוסחת שווי הוגן — 4 שלבים:</p>
        <p className="text-xs text-indigo-700 font-mono">① הכנסות עתידיות = הכנסות × (1 + צמיחה)^שנים</p>
        <p className="text-xs text-indigo-700 font-mono">② EPS עתידי = הכנסות עתידיות × שולי רווח נקי</p>
        <p className="text-xs text-indigo-700 font-mono">③ מחיר עתידי = EPS עתידי × מכפיל רווח</p>
        <p className="text-xs text-indigo-700 font-mono">④ שווי הוגן = מחיר עתידי ÷ (1 + ריבית)^שנים</p>
      </div>

      {/* Stock type toggle */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm font-semibold text-[var(--color-text-secondary)]">סוג מניה:</span>
        <div className="flex rounded-xl overflow-hidden border-2 border-gray-200 text-sm font-semibold">
          <button
            onClick={() => setStockKind('growth')}
            className={`px-5 py-2.5 transition-colors ${
              stockKind === 'growth'
                ? 'bg-violet-600 text-white'
                : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
            }`}
          >
            מניית צמיחה — 5 שנים
          </button>
          <button
            onClick={() => setStockKind('value')}
            className={`px-5 py-2.5 transition-colors ${
              stockKind === 'value'
                ? 'bg-emerald-600 text-white'
                : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
            }`}
          >
            מניית ערך — 10 שנים
          </button>
        </div>
        <span className="text-xs text-[var(--color-text-muted)]">אופק תחזית: {years} שנים</span>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CalcInput
          label="הכנסות למניה"
          value={revenue}
          onChange={setRevenue}
          prefix="$"
          placeholder="100"
          hint="Revenue per share"
        />
        <CalcInput
          label="רווח נקי למניה (EPS)"
          value={eps}
          onChange={setEps}
          prefix="$"
          placeholder="10"
          hint={impliedMargin ? `שולי ${impliedMargin}` : 'EPS'}
        />
        <CalcInput
          label="שולי רווח נקי"
          value={netMargin}
          onChange={setNetMargin}
          suffix="%"
          placeholder="15"
          hint="Net margin"
        />
        <CalcInput
          label="קצב צמיחה שנתי משוער (EPS next 5Y)"
          value={growthRate}
          onChange={setGrowthRate}
          suffix="%"
          placeholder="15"
          hint="Growth rate"
        />
        <CalcInput
          label="מכפיל רווח עתידי משוער (Forward P/E)"
          value={forwardPE}
          onChange={setForwardPE}
          suffix="x"
          placeholder="25"
          hint="Forward P/E"
        />
        <CalcInput
          label="שיעור היוון (ריבית)"
          value={discountRate}
          onChange={setDiscountRate}
          suffix="%"
          placeholder="10"
          hint="Discount rate"
        />
      </div>

      {/* Optional current price */}
      <div className="border-t border-dashed border-gray-200 pt-4">
        <CalcInput
          label="מחיר מניה נוכחי — לחישוב מרווח ביטחון (אופציונלי)"
          value={currentPrice}
          onChange={setCurrentPrice}
          prefix="$"
          placeholder="—"
          hint="אופציונלי"
        />
      </div>

      {result ? (
        <div className="space-y-4">
          {/* 4-step breakdown */}
          <div className="bg-[var(--color-bg-secondary)] rounded-2xl p-5">
            <p className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide mb-3">
              פירוט חישוב — {years} שנים קדימה
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-center">
                <p className="text-xs text-red-500 font-semibold mb-1">① הכנסות עתידיות</p>
                <p className="text-lg font-bold text-red-700">${fmtNum(result.futureRevenue, 2)}</p>
              </div>
              <div className="bg-pink-50 border border-pink-100 rounded-xl p-3 text-center">
                <p className="text-xs text-pink-500 font-semibold mb-1">② EPS עתידי</p>
                <p className="text-lg font-bold text-pink-700">${fmtNum(result.futureEPS, 2)}</p>
              </div>
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 text-center">
                <p className="text-xs text-orange-500 font-semibold mb-1">③ מחיר עתידי</p>
                <p className="text-lg font-bold text-orange-700">${fmtNum(result.futurePrice, 2)}</p>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-center">
                <p className="text-xs text-indigo-500 font-semibold mb-1">④ היוון לערך נוכחי</p>
                <p className="text-lg font-bold text-indigo-700">${fmtNum(result.fairValue, 2)}</p>
              </div>
            </div>
          </div>

          {/* Main result */}
          <ResultCard
            label="שווי הוגן למניה"
            value={`$${fmtNum(result.fairValue, 2)}`}
            sub={`מחיר עתידי $${fmtNum(result.futurePrice, 2)} מהוון ל-${years} שנים בריבית ${discountRate}%`}
            accent="bg-indigo-50 border-indigo-300 text-indigo-800"
          />

          {/* Margin of safety */}
          {result.marginOfSafety !== null && (
            <div
              className={`rounded-2xl p-5 border-2 ${
                result.marginOfSafety > 0
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="text-sm font-bold text-[var(--color-text-primary)]">מרווח ביטחון</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                    מחיר נוכחי ${parseFloat(currentPrice).toFixed(2)} · שווי הוגן ${fmtNum(result.fairValue, 2)}
                  </p>
                </div>
                <div className="text-left flex flex-col items-end gap-1">
                  <p
                    className={`text-2xl font-bold font-[family-name:var(--font-rubik)] ${
                      result.marginOfSafety > 0 ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {result.marginOfSafety > 0 ? '+' : ''}
                    {result.marginOfSafety.toFixed(1)}%
                  </p>
                  <Badge
                    label={
                      result.marginOfSafety > 20
                        ? 'זול — שווה בדיקה'
                        : result.marginOfSafety > 0
                        ? 'מחיר הוגן'
                        : 'יקר מהשווי ההוגן'
                    }
                    color={
                      result.marginOfSafety > 20
                        ? 'green'
                        : result.marginOfSafety > 0
                        ? 'blue'
                        : 'red'
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Math summary */}
          <div className="bg-[var(--color-bg-secondary)] rounded-xl p-4 space-y-1.5 text-center">
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              {revenue} × (1 + {growthRate}%)<sup>{years}</sup> = ${fmtNum(result.futureRevenue, 2)} הכנסות
            </p>
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              ${fmtNum(result.futureRevenue, 2)} × {netMargin}% = ${fmtNum(result.futureEPS, 2)} EPS
            </p>
            <p className="text-xs text-[var(--color-text-muted)] font-mono">
              ${fmtNum(result.futureEPS, 2)} × {forwardPE}x = ${fmtNum(result.futurePrice, 2)} מחיר עתידי
            </p>
            <p className="text-xs font-semibold text-[var(--color-text-primary)] font-mono">
              ${fmtNum(result.futurePrice, 2)} ÷ (1 + {discountRate}%)<sup>{years}</sup> ={' '}
              <strong>${fmtNum(result.fairValue, 2)} שווי הוגן</strong>
            </p>
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

// ─── Calculator Card Wrapper ───────────────────────────────────────────────────

function CalcCard({
  id,
  icon,
  headerGradient,
  title,
  englishTitle,
  subtitle,
  children,
}: {
  id: string;
  icon: React.ReactNode;
  headerGradient: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      id={id}
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
    >
      {/* Header stripe */}
      <div className={`px-7 py-5 ${headerGradient}`}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/25 flex items-center justify-center text-white text-xl flex-shrink-0">
            {icon}
          </div>
          <div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-white font-[family-name:var(--font-rubik)]">
                {title}
              </h2>
              <span className="text-white/60 text-sm font-mono">{englishTitle}</span>
            </div>
            <p className="text-white/80 text-sm mt-0.5">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-7">{children}</div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: 'cagr', label: 'CAGR' },
  { id: 'dividend', label: 'תשואת דיבידנד' },
  { id: 'pe-peg', label: 'P/E & PEG' },
  { id: 'ps', label: 'P/S' },
  { id: 'pb', label: 'P/B' },
  { id: 'fair-value', label: 'שווי הוגן' },
];

export default function StockCalculatorsPage() {
  return (
    <>
      <Header />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#1a0050] via-[#3d0099] to-[#7c3aed]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(124,58,237,0.3)_0%,_transparent_70%)] pointer-events-none" />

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
              <FaChartBar className="text-yellow-300" />
              <span>כלי ניתוח מניות</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-5 font-[family-name:var(--font-rubik)] leading-tight"
            >
              מחשבוני{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-yellow-300">מניות</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-400/20 rounded-full -z-0" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed"
            >
              כלים מקצועיים לניתוח השקעות — CAGR, תשואת דיבידנד, P/E, P/S, P/B ועוד
            </motion.p>

            {/* Quick-jump pills */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-3 mt-10"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-semibold px-5 py-2 rounded-full transition-all hover:scale-105"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ── Calculators ── */}
      <section className="py-14 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
        <Container className="max-w-5xl">
          <div className="space-y-10">

            {/* 1 ── CAGR */}
            <CalcCard
              id="cagr"
              icon={<FaChartLine />}
              headerGradient="bg-gradient-to-r from-[#003d99] to-[#0066FF]"
              title="CAGR — תשואה שנתית ממוצעת"
              englishTitle="Compound Annual Growth Rate"
              subtitle="מהי התשואה השנתית הממוצעת שהשיגה ההשקעה לאורך התקופה?"
            >
              <CagrCalculator />
            </CalcCard>

            {/* 2 ── Dividend Yield */}
            <CalcCard
              id="dividend"
              icon={<FaDollarSign />}
              headerGradient="bg-gradient-to-r from-emerald-700 to-emerald-500"
              title="תשואת דיבידנד"
              englishTitle="Dividend Yield"
              subtitle="כמה אחוז מהשקעתך תקבל בחזרה כדיבידנד מדי שנה?"
            >
              <DividendCalculator />
            </CalcCard>

            {/* 3 ── P/E & PEG */}
            <CalcCard
              id="pe-peg"
              icon={<FaBalanceScale />}
              headerGradient="bg-gradient-to-r from-violet-800 to-violet-600"
              title="מכפיל רווח P/E ו-PEG"
              englishTitle="Price-to-Earnings & PEG Ratio"
              subtitle="כמה משקיעים משלמים על כל שקל רווח, ביחס לצמיחת החברה?"
            >
              <PePegCalculator />
            </CalcCard>

            {/* 4 ── P/S */}
            <CalcCard
              id="ps"
              icon={<FaStore />}
              headerGradient="bg-gradient-to-r from-orange-700 to-orange-500"
              title="מכפיל מכירות P/S"
              englishTitle="Price-to-Sales Ratio"
              subtitle="כמה משקיעים משלמים על כל דולר הכנסות של החברה?"
            >
              <PsCalculator />
            </CalcCard>

            {/* 5 ── P/B */}
            <CalcCard
              id="pb"
              icon={<FaBook />}
              headerGradient="bg-gradient-to-r from-teal-700 to-teal-500"
              title="מכפיל הון עצמי P/B"
              englishTitle="Price-to-Book Ratio"
              subtitle="כמה משקיעים משלמים ביחס לשווי הנכסים הנקי של החברה?"
            >
              <PbCalculator />
            </CalcCard>

            {/* 6 ── Fair Value */}
            <CalcCard
              id="fair-value"
              icon={<FaCoins />}
              headerGradient="bg-gradient-to-r from-indigo-900 to-indigo-600"
              title="מחשבון שווי הוגן"
              englishTitle="Fair Value Calculator"
              subtitle="מה השווי ההוגן של המניה לפי תחזית הכנסות, צמיחה ומכפיל רווח עתידי?"
            >
              <FairValueCalculator />
            </CalcCard>

          </div>

          <p className="text-center text-xs text-[var(--color-text-muted)] mt-12 max-w-2xl mx-auto leading-relaxed">
            * הכלים מיועדים להמחשה וחינוך בלבד ואינם מהווים ייעוץ השקעות. בצע בדיקה עצמאית לפני כל
            החלטת השקעה.
          </p>
        </Container>
      </section>

      <Footer />
    </>
  );
}
