'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FaChartLine,
  FaUsers,
  FaBook,
  FaDollarSign,
  FaBriefcase,
  FaChartPie,
  FaBullseye,
  FaCog,
  FaPlus,
  FaTrash,
  FaHandshake,
} from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';

// ─── Constants ────────────────────────────────────────────────────────────────

const USD_TO_ILS = 3.7;
const VAT_RATE = 0.17;
const ESTIMATED_TAX_RATE = 0.23;

// ─── Types ────────────────────────────────────────────────────────────────────

interface DiscordTier {
  name: string;
  price: number;
  count: number;
}

interface CourseTier {
  name: string;
  price: number;
  count: number;
}

interface StaffMember {
  name: string;
  salary: number;
}

interface Portfolio {
  size: number;
  fee: number;
  yield: number;
  successFee: number;
}

interface Partners {
  colmexCount: number;
  tradingCommPerUser: number;
  sitePrice: number;
  siteCount: number;
  partnershipPrice: number;
  partnershipUsers: number;
}

interface Expenses {
  marketing: number;
  overhead: number;
}

// ─── Utilities ────────────────────────────────────────────────────────────────

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0,
  }).format(val);

// ─── Sub-components ──────────────────────────────────────────────────────────

function SectionCard({
  title,
  icon: Icon,
  iconColor,
  children,
  action,
}: {
  title: string;
  icon: React.ElementType;
  iconColor: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-[var(--color-text-primary)] flex items-center gap-2 font-[family-name:var(--font-rubik)]">
          <Icon className={iconColor} />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = 'number',
  step,
  readOnly,
  small,
}: {
  label?: string;
  value: string | number;
  onChange?: (v: string) => void;
  type?: string;
  step?: string;
  readOnly?: boolean;
  small?: boolean;
}) {
  return (
    <div className={label ? '' : 'flex-1'}>
      {label && (
        <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        step={step}
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
        className={`w-full border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] outline-none transition-all ${
          small ? 'p-1.5 text-xs' : 'p-2.5 text-sm'
        } ${readOnly ? 'text-[var(--color-text-muted)] cursor-default' : 'text-[var(--color-text-primary)]'}`}
      />
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function BusinessCalculatorPage() {
  const [portfolio, setPortfolio] = useState<Portfolio>({
    size: 10_000_000,
    fee: 1.5,
    yield: 10,
    successFee: 20,
  });

  const [discord, setDiscord] = useState<DiscordTier[]>([
    { name: 'בסיסי', price: 150, count: 50 },
    { name: 'VIP', price: 450, count: 20 },
    { name: 'איתותים', price: 800, count: 10 },
  ]);

  const [courses, setCourses] = useState<CourseTier[]>([
    { name: 'מתחילים', price: 2500, count: 20 },
    { name: 'מתקדמים', price: 5500, count: 10 },
    { name: 'מסחר יומי', price: 8000, count: 5 },
    { name: 'ליווי אישי', price: 15000, count: 2 },
  ]);

  const [partners, setPartners] = useState<Partners>({
    colmexCount: 10,
    tradingCommPerUser: 10,
    sitePrice: 25,
    siteCount: 100,
    partnershipPrice: 500,
    partnershipUsers: 5,
  });

  const [staff, setStaff] = useState<StaffMember[]>([
    { name: 'מנהל תיקים', salary: 15000 },
    { name: 'איש מכירות', salary: 10000 },
    { name: 'תמיכה', salary: 8000 },
  ]);

  const [expenses, setExpenses] = useState<Expenses>({
    marketing: 15000,
    overhead: 5000,
  });

  // ─── Calculations ──────────────────────────────────────────────────────────

  const metrics = useMemo(() => {
    const managementFeeRev = portfolio.size * (portfolio.fee / 100);
    const profit = portfolio.size * (portfolio.yield / 100);
    const successFeeRev = profit > 0 ? profit * (portfolio.successFee / 100) : 0;
    const totalPortfolioRev = managementFeeRev + successFeeRev;

    const discordRev = discord.reduce((acc, t) => acc + t.price * t.count, 0);
    const coursesRev = courses.reduce((acc, t) => acc + t.price * t.count, 0);

    const colmexOneTimeRev = partners.colmexCount * 300 * USD_TO_ILS;
    const colmexRecurringComm = partners.colmexCount * partners.tradingCommPerUser * USD_TO_ILS;
    const siteRev = partners.siteCount * partners.sitePrice * USD_TO_ILS;
    const generalPartnershipRev = partners.partnershipPrice * partners.partnershipUsers;
    const totalPartnerRev = colmexOneTimeRev + colmexRecurringComm + siteRev + generalPartnershipRev;

    const grossRevenue = totalPortfolioRev + discordRev + coursesRev + totalPartnerRev;

    const totalSalaries = staff.reduce((acc, s) => acc + s.salary, 0);
    const totalExpenses = totalSalaries + expenses.marketing + expenses.overhead;

    const revenueExclVat = grossRevenue / (1 + VAT_RATE);
    const vatAmount = grossRevenue - revenueExclVat;
    const profitBeforeTax = Math.max(0, revenueExclVat - totalExpenses);
    const incomeTax = profitBeforeTax * ESTIMATED_TAX_RATE;
    const netProfit = profitBeforeTax - incomeTax;

    return {
      totalPortfolioRev,
      discordRev,
      coursesRev,
      totalPartnerRev,
      grossRevenue,
      totalExpenses,
      vatAmount,
      incomeTax,
      netProfit,
      totalSalaries,
      colmexOneTimeRev,
      colmexRecurringComm,
      generalPartnershipRev,
      siteRev,
    };
  }, [portfolio, discord, courses, partners, staff, expenses]);

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const updateDiscord = (index: number, key: keyof DiscordTier, val: string) => {
    const next = [...discord];
    if (key === 'price' || key === 'count') next[index][key] = parseFloat(val) || 0;
    setDiscord(next);
  };

  const updateCourse = (index: number, key: keyof CourseTier, val: string) => {
    const next = [...courses];
    if (key === 'price' || key === 'count') next[index][key] = parseFloat(val) || 0;
    setCourses(next);
  };

  const updateStaff = (index: number, key: keyof StaffMember, val: string) => {
    const next = [...staff];
    if (key === 'salary') next[index].salary = parseFloat(val) || 0;
    else next[index].name = val;
    setStaff(next);
  };

  const marginPct =
    metrics.grossRevenue > 0
      ? Math.min(100, (metrics.netProfit / metrics.grossRevenue) * 100)
      : 0;

  const incomeBreakdown = [
    { label: 'ניהול תיקים', val: metrics.totalPortfolioRev, color: 'bg-blue-500' },
    {
      label: 'דיסקורד/אתר',
      val: metrics.discordRev + metrics.siteRev,
      color: 'bg-purple-500',
    },
    { label: 'קורסים', val: metrics.coursesRev, color: 'bg-indigo-500' },
    {
      label: "קולמקס ושת\"פים",
      val: metrics.colmexOneTimeRev + metrics.colmexRecurringComm + metrics.generalPartnershipRev,
      color: 'bg-emerald-500',
    },
  ];

  return (
    <>
      <Header />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-br from-[#003d99] via-[var(--color-primary)] to-[#4d94ff]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" />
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
              <FaArrowTrendUp className="text-yellow-300" />
              <span>מחשבון עסקי</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-rubik)] leading-tight"
            >
              מחשבון רווחיות —{' '}
              <span className="relative">
                <span className="relative z-10 text-yellow-300">עסק שוק ההון</span>
                <span className="absolute bottom-0 left-0 right-0 h-3 bg-yellow-400/20 rounded-full -z-0" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-white/85 max-w-xl mx-auto mb-10"
            >
              נהלו את המספרים שלכם בצורה חכמה ומסודרת
            </motion.p>

            {/* Live summary in hero */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-6 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-8 py-4"
            >
              <div className="text-center">
                <div className="text-xs text-white/70 mb-0.5">הכנסה גולמית</div>
                <div className="text-2xl font-bold font-[family-name:var(--font-rubik)] text-white">
                  {formatCurrency(metrics.grossRevenue)}
                </div>
              </div>
              <div className="w-px h-10 bg-white/25" />
              <div className="text-center">
                <div className="text-xs text-white/70 mb-0.5">רווח נקי חודשי</div>
                <div className="text-2xl font-bold font-[family-name:var(--font-rubik)] text-yellow-300">
                  {formatCurrency(metrics.netProfit)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ── Calculator ── */}
      <section className="py-12 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
        <Container className="max-w-7xl">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* ── SIDEBAR ── */}
            <motion.div variants={fadeInUp} className="space-y-5">

              {/* Staff & Salaries */}
              <SectionCard
                title="צוות ושכר"
                icon={FaUsers}
                iconColor="text-slate-500"
                action={
                  <button
                    onClick={() => setStaff([...staff, { name: 'עובד חדש', salary: 8000 }])}
                    className="w-7 h-7 bg-blue-50 hover:bg-blue-100 text-[var(--color-primary)] rounded-full flex items-center justify-center transition-colors"
                  >
                    <FaPlus className="text-xs" />
                  </button>
                }
              >
                <div className="space-y-2">
                  {staff.map((member, idx) => (
                    <div key={idx} className="flex gap-2 items-center bg-gray-50 rounded-xl p-2">
                      <input
                        className="flex-1 min-w-0 p-1.5 text-xs border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                        value={member.name}
                        onChange={(e) => updateStaff(idx, 'name', e.target.value)}
                      />
                      <input
                        className="w-20 p-1.5 text-xs border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                        type="number"
                        value={member.salary}
                        onChange={(e) => updateStaff(idx, 'salary', e.target.value)}
                      />
                      <button
                        onClick={() => setStaff(staff.filter((_, i) => i !== idx))}
                        className="text-red-400 hover:text-red-600 flex-shrink-0"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-gray-100 flex justify-between text-sm font-bold">
                    <span className="text-[var(--color-text-secondary)]">סה"כ שכר:</span>
                    <span className="text-[var(--color-text-primary)]">
                      {formatCurrency(metrics.totalSalaries)}
                    </span>
                  </div>
                </div>
              </SectionCard>

              {/* Extra Expenses */}
              <SectionCard title="הוצאות נוספות" icon={FaCog} iconColor="text-slate-400">
                <div className="space-y-3">
                  <InputField
                    label="תקציב שיווק (₪)"
                    value={expenses.marketing}
                    onChange={(v) => setExpenses({ ...expenses, marketing: parseInt(v) || 0 })}
                  />
                  <InputField
                    label="הוצאות קבועות/משרד (₪)"
                    value={expenses.overhead}
                    onChange={(v) => setExpenses({ ...expenses, overhead: parseInt(v) || 0 })}
                  />
                </div>
              </SectionCard>

              {/* Financial Summary */}
              <SectionCard title="סיכום כספי" icon={FaChartPie} iconColor="text-blue-500">
                <div className="space-y-2 text-sm">
                  {[
                    {
                      label: 'סה"כ הכנסות (ברוטו)',
                      val: formatCurrency(metrics.grossRevenue),
                      color: 'text-[var(--color-text-primary)]',
                    },
                    {
                      label: 'הוצאות תפעול ושכר',
                      val: `-${formatCurrency(metrics.totalExpenses)}`,
                      color: 'text-red-500',
                    },
                    {
                      label: 'מע"מ (17%)',
                      val: `-${formatCurrency(metrics.vatAmount)}`,
                      color: 'text-red-400',
                    },
                    {
                      label: 'מס חברות משוער (23%)',
                      val: `-${formatCurrency(metrics.incomeTax)}`,
                      color: 'text-red-400',
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between py-1.5 border-b border-gray-50"
                    >
                      <span className="text-[var(--color-text-secondary)]">{row.label}</span>
                      <span className={`font-bold ${row.color}`}>{row.val}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2">
                    <span className="text-base font-bold text-[var(--color-text-primary)]">
                      רווח נקי סופי
                    </span>
                    <span className="text-base font-bold text-emerald-600">
                      {formatCurrency(metrics.netProfit)}
                    </span>
                  </div>
                </div>

                {/* Margin bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-[var(--color-text-muted)] mb-1">
                    <span>אחוז רווחיות (Margin)</span>
                    <span className="font-bold text-emerald-600">{marginPct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${marginPct}%` }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              </SectionCard>

              {/* Income Breakdown */}
              <SectionCard title="פילוח הכנסות" icon={FaChartLine} iconColor="text-indigo-500">
                <div className="space-y-3">
                  {incomeBreakdown.map((item) => {
                    const pct =
                      metrics.grossRevenue > 0
                        ? (item.val / metrics.grossRevenue) * 100
                        : 0;
                    return (
                      <div key={item.label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[var(--color-text-secondary)]">{item.label}</span>
                          <span className="font-bold text-[var(--color-text-primary)]">
                            {Math.round(pct)}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${item.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SectionCard>
            </motion.div>

            {/* ── MAIN CONTENT ── */}
            <motion.div variants={fadeInUp} className="lg:col-span-2 space-y-5">

              {/* Portfolio Management */}
              <SectionCard title="ניהול תיקים" icon={FaBriefcase} iconColor="text-blue-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1">
                      גודל תיק מנוהל (₪)
                    </label>
                    <input
                      dir="ltr"
                      type="range"
                      min={1_000_000}
                      max={50_000_000}
                      step={500_000}
                      value={portfolio.size}
                      onChange={(e) =>
                        setPortfolio({ ...portfolio, size: parseInt(e.target.value) })
                      }
                      className="w-full h-2 rounded-full cursor-pointer appearance-none"
                      style={{
                        accentColor: 'var(--color-primary)',
                        background: `linear-gradient(to right, var(--color-primary) ${((portfolio.size - 1_000_000) / (50_000_000 - 1_000_000)) * 100}%, #e2e8f0 ${((portfolio.size - 1_000_000) / (50_000_000 - 1_000_000)) * 100}%)`,
                      }}
                    />
                    <div className="text-base font-bold text-[var(--color-primary)] mt-1">
                      {formatCurrency(portfolio.size)}
                    </div>
                  </div>
                  <InputField
                    label="תשואה חודשית ממוצעת (%)"
                    value={portfolio.yield}
                    onChange={(v) => setPortfolio({ ...portfolio, yield: parseFloat(v) || 0 })}
                  />
                  <InputField
                    label="דמי ניהול שנתיים (%)"
                    value={portfolio.fee}
                    step="0.1"
                    onChange={(v) => setPortfolio({ ...portfolio, fee: parseFloat(v) || 0 })}
                  />
                  <InputField
                    label="דמי הצלחה מהרווח (%)"
                    value={portfolio.successFee}
                    onChange={(v) =>
                      setPortfolio({ ...portfolio, successFee: parseFloat(v) || 0 })
                    }
                  />
                </div>
              </SectionCard>

              {/* Courses */}
              <SectionCard title="קורסים (4 סוגים)" icon={FaBook} iconColor="text-indigo-500">
                <div className="space-y-2.5">
                  <div className="grid grid-cols-3 gap-2 text-xs font-semibold text-[var(--color-text-muted)] px-1">
                    <span>סוג קורס</span>
                    <span>מחיר (₪)</span>
                    <span>כמות</span>
                  </div>
                  {courses.map((course, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-3 gap-2 items-center bg-gray-50 rounded-xl px-3 py-2"
                    >
                      <span className="text-sm font-medium text-[var(--color-text-primary)]">
                        {course.name}
                      </span>
                      <input
                        type="number"
                        value={course.price}
                        onChange={(e) => updateCourse(idx, 'price', e.target.value)}
                        className="w-full p-2 text-sm border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                      />
                      <input
                        type="number"
                        value={course.count}
                        onChange={(e) => updateCourse(idx, 'count', e.target.value)}
                        className="w-full p-2 text-sm border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>

              {/* Discord/Site + Partners */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Discord & Site */}
                <SectionCard title="דיסקורד ואתר" icon={FaUsers} iconColor="text-purple-500">
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-3 gap-1 text-xs font-semibold text-[var(--color-text-muted)] px-1">
                      <span className="col-span-1">רמה</span>
                      <span>כמות</span>
                      <span>מחיר</span>
                    </div>
                    {discord.map((tier, idx) => (
                      <div key={idx} className="grid grid-cols-3 gap-1 items-center">
                        <span className="text-xs font-medium text-[var(--color-text-primary)] bg-gray-50 rounded-lg p-1.5 text-center">
                          {tier.name}
                        </span>
                        <input
                          type="number"
                          value={tier.count}
                          onChange={(e) => updateDiscord(idx, 'count', e.target.value)}
                          className="w-full p-1.5 text-xs border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                        />
                        <input
                          type="number"
                          value={tier.price}
                          onChange={(e) => updateDiscord(idx, 'price', e.target.value)}
                          className="w-full p-1.5 text-xs border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
                        />
                      </div>
                    ))}
                    <div className="border-t border-gray-100 pt-3 mt-1">
                      <p className="text-xs font-semibold text-[var(--color-text-muted)] mb-1.5">
                        הרשמה לאתר ($10–$35)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <InputField
                          label="מחיר $"
                          value={partners.sitePrice}
                          onChange={(v) => setPartners({ ...partners, sitePrice: parseFloat(v) || 0 })}
                          small
                        />
                        <InputField
                          label="כמות"
                          value={partners.siteCount}
                          onChange={(v) => setPartners({ ...partners, siteCount: parseFloat(v) || 0 })}
                          small
                        />
                      </div>
                    </div>
                  </div>
                </SectionCard>

                {/* Partners */}
                <SectionCard title="הפניות ושותפים" icon={FaBullseye} iconColor="text-red-500">
                  <div className="space-y-3">
                    {/* Colmex */}
                    <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                      <p className="text-xs font-bold text-[var(--color-text-primary)] mb-2 flex items-center gap-1">
                        <FaDollarSign className="text-red-500" />
                        קולמקס (Colmex)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <InputField
                          label="כמות מופנים"
                          value={partners.colmexCount}
                          onChange={(v) => setPartners({ ...partners, colmexCount: parseFloat(v) || 0 })}
                          small
                        />
                        <InputField
                          label="עמלת מסחר ליוזר ($)"
                          value={partners.tradingCommPerUser}
                          onChange={(v) =>
                            setPartners({ ...partners, tradingCommPerUser: parseFloat(v) || 0 })
                          }
                          small
                        />
                      </div>
                      <div className="mt-2 space-y-0.5">
                        <p className="text-xs text-red-600 font-medium italic">
                          רווח חד פעמי: {formatCurrency(metrics.colmexOneTimeRev)} ($300 × {partners.colmexCount})
                        </p>
                        <p className="text-xs text-red-500 font-medium italic">
                          עמלות מסחר שוטפות: {formatCurrency(metrics.colmexRecurringComm)} לחודש
                        </p>
                      </div>
                    </div>

                    {/* Partnerships */}
                    <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                      <p className="text-xs font-bold text-[var(--color-text-primary)] mb-2 flex items-center gap-1">
                        <FaHandshake className="text-emerald-500" />
                        שת"פים (לפי עסקה)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <InputField
                          label="מחיר לעסקה (₪)"
                          value={partners.partnershipPrice}
                          onChange={(v) =>
                            setPartners({ ...partners, partnershipPrice: parseFloat(v) || 0 })
                          }
                          small
                        />
                        <InputField
                          label="מס' יוזרים שסגרו"
                          value={partners.partnershipUsers}
                          onChange={(v) =>
                            setPartners({ ...partners, partnershipUsers: parseFloat(v) || 0 })
                          }
                          small
                        />
                      </div>
                      <p className="text-xs text-emerald-600 font-medium mt-2">
                        סה"כ מהסכמים: {formatCurrency(metrics.generalPartnershipRev)}
                      </p>
                    </div>
                  </div>
                </SectionCard>
              </div>
            </motion.div>
          </motion.div>

          {/* Disclaimer */}
          <p className="text-center text-xs text-[var(--color-text-muted)] mt-8 max-w-2xl mx-auto leading-relaxed">
            * החישובים הינם הערכה בלבד ואינם מהווים ייעוץ פיננסי. המספרים מציגים תרחיש חודשי
            משוקלל בהתאם לנתוני הקלט שהוזנו.
          </p>
        </Container>
      </section>

      <Footer />
    </>
  );
}
