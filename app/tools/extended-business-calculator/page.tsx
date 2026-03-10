'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FaChartLine,
  FaUsers,
  FaDollarSign,
  FaCog,
  FaWallet,
  FaYoutube,
  FaInstagram,
  FaMobileAlt,
  FaChartBar,
  FaThLarge,
  FaCoins,
  FaDownload,
  FaReceipt,
  FaChevronRight,
  FaChevronLeft,
  FaChevronDown,
  FaChevronUp,
  FaInfoCircle,
} from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';

// --- Constants ---
const USD_TO_ILS = 3.7;
const VAT_RATE = 0.17;
const ESTIMATED_TAX_RATE = 0.23;

// --- Types ---
interface MonthData {
  month: number;
  discordUsers: number;
  coursesSold: number;
  coursePriceOverride: number | null;
  colmexRef: number;
  siteUsers: number;
  partnerships: number;
  marketing: number;
  extraOverhead: number;
  portfolioFeeOverride: number | null;
  successFeeOverride: number | null;
  youtubeOverride: number | null;
  tiktokOverride: number | null;
  instagramOverride: number | null;
  monthlyAUM: number;
  salary1: number;
  salary2: number;
  salary3: number;
}

// --- Utilities ---
const formatCurrency = (val: number) =>
  new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0,
  }).format(val || 0);

const formatNumber = (val: number) =>
  new Intl.NumberFormat('he-IL').format(Math.round(val || 0));

// --- Page ---
export default function ExtendedBusinessCalculatorPage() {
  // --- Navigation State ---
  const [activeTab, setActiveTab] = useState<'projections' | 'general'>('projections');
  const [expandedMonth, setExpandedMonth] = useState<number | null>(null);

  // --- Global Settings State ---
  const [portfolioBase, setPortfolioBase] = useState({ size: 10000000, fee: 1.5, yield: 2, successFee: 20 });
  const [prices, setPrices] = useState({
    discordAvg: 350,
    courseAvg: 4500,
    siteAvg: 25,
    colmexCPA: 300,
    colmexTrade: 10,
    partnershipAvg: 1000,
  });

  const [socialBase, setSocialBase] = useState({
    youtube: 1000,
    tiktok: 100,
    instagram: 2000,
  });

  // --- Initialize Monthly Data ---
  const initialMonthlyData: MonthData[] = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    let discordUsers = 0;
    let marketing = 150;
    let coursesSold = 0;
    let colmexRef = 2;

    if (month === 1) { discordUsers = 30; marketing = 150; coursesSold = 0; colmexRef = 3; }
    else if (month === 2) { discordUsers = 60; marketing = 250; coursesSold = 0; colmexRef = 2; }
    else if (month === 3) { discordUsers = 90; marketing = 300; coursesSold = 1; colmexRef = 2; }
    else if (month === 4) { discordUsers = 100; marketing = 150; coursesSold = 0; colmexRef = 2; }
    else {
      discordUsers = Math.round(100 * Math.pow(1.10, month - 4));
      marketing = 150;
      coursesSold = 0;
      colmexRef = 2;
    }

    return {
      month,
      discordUsers,
      coursesSold,
      coursePriceOverride: null,
      colmexRef,
      siteUsers: 0,
      partnerships: 0,
      marketing,
      extraOverhead: 0,
      portfolioFeeOverride: null,
      successFeeOverride: null,
      youtubeOverride: null,
      tiktokOverride: null,
      instagramOverride: null,
      monthlyAUM: 0,
      salary1: 0,
      salary2: 0,
      salary3: 0,
    };
  });

  const [monthlyData, setMonthlyData] = useState<MonthData[]>(initialMonthlyData);
  const [selectedMonth, setSelectedMonth] = useState(1);

  // --- Calculations ---
  const fullReport = useMemo(() => {
    const report: any[] = [];

    monthlyData.forEach((month) => {
      const getFollowers = (platform: string, m: number) => {
        if (platform === 'youtube') {
          return m <= 3 ? 0 : Math.round(1000 * Math.pow(1.10, m - 4));
        }
        if (platform === 'tiktok') {
          if (m === 1) return 100;
          if (m === 2) return 160;
          if (m === 3) return 300;
          if (m === 4) return 450;
          return Math.round(450 * Math.pow(1.15, m - 4));
        }
        return Math.round(socialBase.instagram * Math.pow(1.07, m - 1));
      };

      const followers = {
        youtube: month.youtubeOverride !== null ? month.youtubeOverride : getFollowers('youtube', month.month),
        tiktok: month.tiktokOverride !== null ? month.tiktokOverride : getFollowers('tiktok', month.month),
        instagram: month.instagramOverride !== null ? month.instagramOverride : getFollowers('instagram', month.month),
      };

      const currentAUM = month.monthlyAUM || 0;
      const activePortfolioFee = month.portfolioFeeOverride !== null ? month.portfolioFeeOverride : portfolioBase.fee;
      const activeSuccessFee = month.successFeeOverride !== null ? month.successFeeOverride : portfolioBase.successFee;
      const activeCoursePrice = month.coursePriceOverride !== null ? month.coursePriceOverride : prices.courseAvg;

      const mgtFee = currentAUM * (activePortfolioFee / 100 / 12);
      const monthlyProfit = currentAUM * (portfolioBase.yield / 100);
      const successFee = monthlyProfit > 0 ? monthlyProfit * (activeSuccessFee / 100) : 0;

      const discordRev = (month.discordUsers || 0) * prices.discordAvg;
      const siteRev = (month.siteUsers || 0) * prices.siteAvg * USD_TO_ILS;

      const courseRev = (month.coursesSold || 0) * activeCoursePrice;
      const colmexOneTime = (month.colmexRef || 0) * prices.colmexCPA * USD_TO_ILS;
      const colmexRecurring = (month.colmexRef || 0) * prices.colmexTrade * USD_TO_ILS;
      const partRev = (month.partnerships || 0) * prices.partnershipAvg;
      const totalColmexRev = colmexOneTime + colmexRecurring;

      const grossIncome = mgtFee + successFee + discordRev + siteRev + courseRev + totalColmexRev + partRev;

      const salariesSum = (month.salary1 || 0) + (month.salary2 || 0) + (month.salary3 || 0);
      const totalExp = salariesSum + (month.marketing || 0) + (month.extraOverhead || 0);

      const revExVat = grossIncome / (1 + VAT_RATE);
      const vatAmount = grossIncome - revExVat;
      const ebitda = revExVat - totalExp;
      const incomeTax = ebitda > 0 ? ebitda * ESTIMATED_TAX_RATE : 0;
      const netProfit = ebitda - incomeTax;

      report.push({
        ...month,
        activePortfolioFee,
        activeSuccessFee,
        activeCoursePrice,
        followers,
        mgtFeeRev: mgtFee,
        successFeeRev: successFee,
        discordRev,
        siteRev,
        courseRev,
        totalColmexRev,
        grossIncome,
        salariesSum,
        totalExp,
        vatAmount,
        incomeTax,
        netProfit,
        conservative: netProfit * 0.8,
        optimistic: netProfit * 1.25,
        currentAUM,
      });
    });

    return report;
  }, [monthlyData, portfolioBase, prices, socialBase]);

  // SAFE Update Handler
  const updateMonthField = (monthNum: number, field: string, value: string) => {
    setMonthlyData(prev => prev.map(m => {
      if (m.month === monthNum) {
        if (value === '') {
          return { ...m, [field]: field.includes('Override') ? null : 0 };
        }
        const parsedValue = parseFloat(value);
        return { ...m, [field]: isNaN(parsedValue) ? 0 : parsedValue };
      }
      return m;
    }));
  };

  const exportToCSV = () => {
    const BOM = '\uFEFF';
    const csvData: (string | number)[][] = [
      ['דו"ח תחזית עסקית שוק ההון'],
      [`תאריך הפקה: ${new Date().toLocaleDateString('he-IL')}`],
      [],
      ['--- הגדרות גלובליות ---'],
      ['תשואה חודשית (%)', portfolioBase.yield],
      ['דמי ניהול בסיס (%)', portfolioBase.fee],
      ['דמי הצלחה בסיס (%)', portfolioBase.successFee],
      ['מחיר קורס בסיס', prices.courseAvg],
      ['מחיר מנוי דיסקורד', prices.discordAvg],
      [],
    ];

    const headers = [
      'חודש', 'הון מנוהל (AUM)', 'עוקבי יוטיוב', 'עוקבי טיקטוק', 'עוקבי אינסטגרם',
      '',
      'הכנסה ברוטו', 'דמי ניהול', 'דמי הצלחה', 'דיסקורד', 'קורסים', 'קולמקס ושת"פים',
      '',
      'סה"כ הוצאות', 'משכורת 1', 'משכורת 2', 'משכורת 3', 'שיווק',
      '',
      'רווח נקי סופי', 'שמרני (80%)', 'אופטימי (125%)', 'מע"מ משוער', 'מס חברות משוער',
    ];
    csvData.push(headers);

    fullReport.forEach(m => {
      csvData.push([
        m.month, m.currentAUM, m.followers.youtube, m.followers.tiktok, m.followers.instagram,
        '',
        m.grossIncome.toFixed(0), m.mgtFeeRev.toFixed(0), m.successFeeRev.toFixed(0), m.discordRev.toFixed(0), m.courseRev.toFixed(0), m.totalColmexRev.toFixed(0),
        '',
        m.totalExp.toFixed(0), m.salary1, m.salary2, m.salary3, m.marketing,
        '',
        m.netProfit.toFixed(0), m.conservative.toFixed(0), m.optimistic.toFixed(0), m.vatAmount.toFixed(0), m.incomeTax.toFixed(0),
      ]);
    });

    const csvString = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([BOM + csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.body.appendChild(document.createElement('a'));
    link.href = url;
    link.download = `Business_Forecast_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Header />

      {/* Hero */}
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
              <span>מחשבון עסק מורחב</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-rubik)] leading-tight"
            >
              מחשבון עסק מורחב —{' '}
              <span className="relative">
                <span className="relative z-10 text-yellow-300">תחזית שנתית</span>
                <span className="absolute bottom-0 left-0 right-0 h-3 bg-yellow-400/20 rounded-full -z-0" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-white/85 max-w-xl mx-auto mb-10"
            >
              תכנון עסקי מתקדם עם דו"ח P&L חודשי ותחזיות שמרני/אופטימי
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-6 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-8 py-4"
            >
              <div className="text-center">
                <div className="text-xs text-white/70 mb-0.5">רווח שנתי צפוי (Expected)</div>
                <div className="text-2xl font-bold font-[family-name:var(--font-rubik)] text-yellow-300">
                  {formatCurrency(fullReport.reduce((acc: number, curr: any) => acc + curr.netProfit, 0))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white" dir="rtl">
        <Container className="max-w-[1450px]">

          {/* Tab Navigation */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-200 w-full md:w-auto overflow-x-auto">
              <button
                onClick={() => setActiveTab('general')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap text-sm ${activeTab === 'general' ? 'bg-[var(--color-primary)] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <FaThLarge /> מחשבון כללי
              </button>
              <button
                onClick={() => setActiveTab('projections')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap text-sm ${activeTab === 'projections' ? 'bg-[var(--color-primary)] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <FaChartBar /> דו"ח תחזית P&L
              </button>
              <button
                onClick={exportToCSV}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-emerald-600 hover:bg-emerald-50 transition-all whitespace-nowrap text-sm border border-transparent mr-2"
                title="ייצא נתונים סטטיים נקיים"
              >
                <FaDownload /> ייצא לאקסל
              </button>
            </div>
          </div>

          {activeTab === 'general' ? (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <motion.div variants={fadeInUp} className="lg:col-span-1 space-y-6">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-200">
                  <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b pb-4 font-[family-name:var(--font-rubik)]">
                    <FaWallet className="text-blue-500" /> הגדרות הון (משפיע גלובלית)
                  </h2>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">תשואה צפויה %</label>
                        <input type="number" value={portfolioBase.yield} onChange={e => setPortfolioBase({ ...portfolioBase, yield: parseFloat(e.target.value) || 0 })} className="w-full bg-transparent font-black text-xl text-blue-600 outline-none" />
                      </div>
                      <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                        <label className="text-[10px] font-bold text-gray-400 uppercase">דמי הצלחה %</label>
                        <input type="number" value={portfolioBase.successFee} onChange={e => setPortfolioBase({ ...portfolioBase, successFee: parseFloat(e.target.value) || 0 })} className="w-full bg-transparent font-black text-xl text-blue-600 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1 tracking-wider">דמי ניהול בסיס (%)</label>
                      <input type="number" step="0.1" value={portfolioBase.fee} onChange={e => setPortfolioBase({ ...portfolioBase, fee: parseFloat(e.target.value) || 0 })} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-2xl font-black" />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-200">
                  <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b pb-4 text-emerald-600 font-[family-name:var(--font-rubik)]">
                    <FaDollarSign /> מחירון (מקור לכל החודשים)
                  </h2>
                  <div className="space-y-4">
                    {Object.entries(prices).map(([key, val]) => (
                      <div key={key} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                        <span className="text-xs font-black text-gray-500 capitalize">{key.replace('Avg', '').replace('CPA', ' (CPA)')}</span>
                        <input type="number" value={val} onChange={e => setPrices({ ...prices, [key]: parseFloat(e.target.value) || 0 })} className="w-24 bg-white border border-gray-200 rounded-xl p-2 text-center font-black text-emerald-600 outline-none" />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
                  <h3 className="text-lg opacity-80 font-bold mb-2 flex items-center gap-2 underline decoration-blue-400 decoration-2 underline-offset-4">נקודת מבט - חודש 1</h3>
                  <div className="text-7xl font-black mb-10 tracking-tighter font-[family-name:var(--font-rubik)]">{formatCurrency(fullReport[0]?.netProfit ?? 0)}</div>
                  <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8 mt-4 text-center">
                    <div className="bg-white/5 p-4 rounded-3xl">
                      <div className="text-[10px] uppercase font-black opacity-50 mb-1">הכנסה ברוטו</div>
                      <div className="text-2xl font-black">{formatCurrency(fullReport[0]?.grossIncome ?? 0)}</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-3xl">
                      <div className="text-[10px] uppercase font-black opacity-50 mb-1">הוצאות תפעול</div>
                      <div className="text-2xl font-black text-red-200">{formatCurrency(fullReport[0]?.totalExp ?? 0)}</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-3xl">
                      <div className="text-[10px] uppercase font-black opacity-50 mb-1">מיסוי חודשי</div>
                      <div className="text-2xl font-black text-blue-200">{formatCurrency((fullReport[0]?.incomeTax ?? 0) + (fullReport[0]?.vatAmount ?? 0))}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-200">
                    <h2 className="text-lg font-black mb-4 flex items-center gap-2 font-[family-name:var(--font-rubik)]"><FaYoutube className="text-red-500" /> עוקבי יוטיוב/טיקטוק</h2>
                    <p className="text-xs text-gray-500 leading-relaxed font-bold">
                      המערכת מחשבת אוטומטית יוטיוב 0 בחודשים 1-3. טיקטוק צומח לפי המדרגות שהגדרת ומשם 15%. תוכלו לראות את הכמויות המדויקות בטאב הדו"ח.
                    </p>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-200">
                    <h2 className="text-lg font-black mb-4 flex items-center gap-2 font-[family-name:var(--font-rubik)]"><FaCog className="text-gray-500" /> הוראות תפעול</h2>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      בכל חודש תוכלו להגדיר 3 משכורות שונות (1, 2, 3) בעזרת העורך החודשי המהיר. זה מאפשר לכם להציג גיוס כוח אדם הדרגתי.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            /* --- PROJECTIONS VIEW --- */
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="space-y-6"
            >

              {/* Monthly Editor Tool */}
              <motion.section variants={fadeInUp} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-blue-50">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b pb-6">
                    <div className="flex items-center gap-6">
                      <button onClick={() => setSelectedMonth(m => Math.max(1, m - 1))} className="p-3 hover:bg-gray-100 rounded-2xl border border-gray-200 transition-all"><FaChevronRight /></button>
                      <div>
                        <h2 className="text-3xl font-black text-gray-800 font-[family-name:var(--font-rubik)]">עורך חודשי: חודש {selectedMonth}</h2>
                        <div className="flex gap-4 text-[10px] font-black mt-1 uppercase text-gray-400 tracking-widest">
                          <span className="flex items-center gap-1"><FaYoutube className="text-red-500" /> עריכת נתונים חודשית</span>
                        </div>
                      </div>
                      <button onClick={() => setSelectedMonth(m => Math.min(12, m + 1))} className="p-3 hover:bg-gray-100 rounded-2xl border border-gray-200 transition-all"><FaChevronLeft /></button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Row 1: Sales & Core */}
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                      <div className="bg-blue-50 p-3 rounded-2xl border border-blue-100 shadow-inner">
                        <label className="text-[10px] font-black block mb-2 uppercase text-blue-400">הון (AUM)</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].monthlyAUM || ''} onChange={e => updateMonthField(selectedMonth, 'monthlyAUM', e.target.value)} className="w-full bg-transparent font-black text-blue-700 outline-none text-lg" placeholder="0" />
                      </div>
                      <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-gray-400 tracking-tighter">מנויי דיסקורד</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].discordUsers || ''} onChange={e => updateMonthField(selectedMonth, 'discordUsers', e.target.value)} className="w-full bg-transparent font-black text-gray-700 outline-none text-lg" placeholder="0" />
                      </div>
                      <div className="bg-indigo-50 p-3 rounded-2xl border border-indigo-100 col-span-2 grid grid-cols-2 gap-2 shadow-sm">
                        <div>
                          <label className="text-[10px] font-black block mb-2 uppercase text-indigo-400 tracking-tighter">משתתפים (קורס)</label>
                          <input type="number" value={monthlyData[selectedMonth - 1].coursesSold || ''} onChange={e => updateMonthField(selectedMonth, 'coursesSold', e.target.value)} className="w-full bg-transparent font-black text-indigo-700 outline-none text-lg" placeholder="0" />
                        </div>
                        <div>
                          <label className="text-[10px] font-black block mb-2 uppercase text-indigo-400 tracking-tighter">מחיר קורס</label>
                          <input type="number" placeholder={String(prices.courseAvg)} value={monthlyData[selectedMonth - 1].coursePriceOverride === null ? '' : monthlyData[selectedMonth - 1].coursePriceOverride!} onChange={e => updateMonthField(selectedMonth, 'coursePriceOverride', e.target.value)} className="w-full bg-transparent font-black text-indigo-700 outline-none text-lg placeholder:text-indigo-300" />
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-gray-400 tracking-tighter">קולמקס (CPA)</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].colmexRef || ''} onChange={e => updateMonthField(selectedMonth, 'colmexRef', e.target.value)} className="w-full bg-transparent font-black text-gray-700 outline-none text-lg" placeholder="0" />
                      </div>
                    </div>

                    {/* Row 2: Fees & Expenses */}
                    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                      <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-blue-400 tracking-tighter">ניהול %</label>
                        <input type="number" step="0.1" placeholder={String(portfolioBase.fee)} value={monthlyData[selectedMonth - 1].portfolioFeeOverride === null ? '' : monthlyData[selectedMonth - 1].portfolioFeeOverride!} onChange={e => updateMonthField(selectedMonth, 'portfolioFeeOverride', e.target.value)} className="w-full bg-transparent font-black text-blue-700 outline-none text-lg placeholder:text-blue-300" />
                      </div>
                      <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-blue-400 tracking-tighter">הצלחה %</label>
                        <input type="number" placeholder={String(portfolioBase.successFee)} value={monthlyData[selectedMonth - 1].successFeeOverride === null ? '' : monthlyData[selectedMonth - 1].successFeeOverride!} onChange={e => updateMonthField(selectedMonth, 'successFeeOverride', e.target.value)} className="w-full bg-transparent font-black text-blue-700 outline-none text-lg placeholder:text-blue-300" />
                      </div>
                      <div className="bg-red-50/50 p-3 rounded-2xl border border-red-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-red-400 tracking-tighter">משכורת 1</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].salary1 || ''} onChange={e => updateMonthField(selectedMonth, 'salary1', e.target.value)} className="w-full bg-transparent font-black text-red-700 outline-none text-lg" placeholder="0" />
                      </div>
                      <div className="bg-red-50/50 p-3 rounded-2xl border border-red-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-red-400 tracking-tighter">משכורת 2</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].salary2 || ''} onChange={e => updateMonthField(selectedMonth, 'salary2', e.target.value)} className="w-full bg-transparent font-black text-red-700 outline-none text-lg" placeholder="0" />
                      </div>
                      <div className="bg-red-50/50 p-3 rounded-2xl border border-red-100">
                        <label className="text-[10px] font-black block mb-2 uppercase text-red-400 tracking-tighter">משכורת 3</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].salary3 || ''} onChange={e => updateMonthField(selectedMonth, 'salary3', e.target.value)} className="w-full bg-transparent font-black text-red-700 outline-none text-lg" placeholder="0" />
                      </div>
                      <div className="bg-red-50 p-3 rounded-2xl border border-red-200">
                        <label className="text-[10px] font-black block mb-2 uppercase text-red-500 tracking-tighter">שיווק</label>
                        <input type="number" value={monthlyData[selectedMonth - 1].marketing || ''} onChange={e => updateMonthField(selectedMonth, 'marketing', e.target.value)} className="w-full bg-transparent font-black text-red-800 outline-none text-lg" placeholder="0" />
                      </div>
                    </div>

                    {/* Row 3: Social Media Overrides */}
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 mt-2">
                      <h4 className="text-[10px] font-black uppercase text-gray-400 mb-3 tracking-widest flex items-center gap-2"><FaCoins /> שליטה בעוקבים - (השאר ריק לחישוב אוטומטי)</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="text-[10px] font-bold block mb-1 text-gray-500"><FaYoutube className="inline mr-1 text-red-500" /> עוקבי יוטיוב</label>
                          <input type="number" placeholder="אוטומטי" value={monthlyData[selectedMonth - 1].youtubeOverride === null ? '' : monthlyData[selectedMonth - 1].youtubeOverride!} onChange={e => updateMonthField(selectedMonth, 'youtubeOverride', e.target.value)} className="w-full p-2 rounded-xl bg-white border border-gray-200 font-bold outline-none focus:border-blue-400" />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold block mb-1 text-gray-500"><FaMobileAlt className="inline mr-1 text-purple-500" /> עוקבי טיקטוק</label>
                          <input type="number" placeholder="אוטומטי" value={monthlyData[selectedMonth - 1].tiktokOverride === null ? '' : monthlyData[selectedMonth - 1].tiktokOverride!} onChange={e => updateMonthField(selectedMonth, 'tiktokOverride', e.target.value)} className="w-full p-2 rounded-xl bg-white border border-gray-200 font-bold outline-none focus:border-blue-400" />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold block mb-1 text-gray-500"><FaInstagram className="inline mr-1 text-pink-500" /> עוקבי אינסטגרם</label>
                          <input type="number" placeholder="אוטומטי" value={monthlyData[selectedMonth - 1].instagramOverride === null ? '' : monthlyData[selectedMonth - 1].instagramOverride!} onChange={e => updateMonthField(selectedMonth, 'instagramOverride', e.target.value)} className="w-full p-2 rounded-xl bg-white border border-gray-200 font-bold outline-none focus:border-blue-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* P&L Detailed Table */}
              <motion.div variants={fadeInUp} className="bg-white rounded-[3rem] shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-8 border-b flex justify-between items-center bg-gray-50/50">
                  <h2 className="text-2xl font-black tracking-tighter font-[family-name:var(--font-rubik)]">דו"ח ריווח והפסד (P&L Forecast)</h2>
                  <div className="flex gap-4">
                    <span className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest"><FaInfoCircle /> לחץ על שורה לפירוט מלא של החודש</span>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-white text-[10px] font-black text-gray-400 uppercase tracking-widest border-b">
                        <th className="p-6"># חודש</th>
                        <th className="p-6 text-blue-600">הכנסה ברוטו</th>
                        <th className="p-6 text-red-500">הוצאות תפעול</th>
                        <th className="p-6 font-black">רווח נקי</th>
                        <th className="p-6 bg-red-50/30 text-red-800 text-center">שמרני</th>
                        <th className="p-6 bg-green-50/30 text-green-800 text-center">אופטימי</th>
                        <th className="p-6"></th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {fullReport.map((m, i) => (
                        <React.Fragment key={i}>
                          <tr onClick={() => setExpandedMonth(expandedMonth === m.month ? null : m.month)} className={`border-b border-gray-50 transition-all hover:bg-gray-50 cursor-pointer ${expandedMonth === m.month ? 'bg-blue-50/50' : ''}`}>
                            <td className="p-6 font-black text-gray-400">חודש {m.month}</td>
                            <td className="p-6 font-bold text-blue-700 tracking-tighter">{formatCurrency(m.grossIncome)}</td>
                            <td className="p-6 text-red-500 tracking-tighter font-bold">-{formatCurrency(m.totalExp)}</td>
                            <td className="p-6 font-black text-gray-800 tracking-tighter">{formatCurrency(m.netProfit)}</td>
                            <td className="p-6 bg-red-50/30 text-center font-bold text-red-700 opacity-60 tracking-tighter">{formatCurrency(m.conservative)}</td>
                            <td className="p-6 bg-green-50/30 text-center font-bold text-green-700 tracking-tighter">{formatCurrency(m.optimistic)}</td>
                            <td className="p-6 text-gray-300">
                              {expandedMonth === m.month ? <FaChevronUp /> : <FaChevronDown />}
                            </td>
                          </tr>

                          {/* Expanded Details Section */}
                          {expandedMonth === m.month && (
                            <tr className="bg-gray-50/80 border-b-2 border-blue-100">
                              <td colSpan={7} className="p-10 border-b-2 border-blue-100">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                                  {/* Incomes */}
                                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-blue-100">
                                    <h4 className="text-xs font-black text-blue-600 uppercase mb-6 flex items-center gap-2 border-b pb-4 tracking-widest">
                                      <FaArrowTrendUp /> פירוט הכנסות (AUM: {formatCurrency(m.currentAUM)})
                                    </h4>
                                    <div className="space-y-4">
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">דמי ניהול ({m.activePortfolioFee}%):</span>
                                        <span className="font-black text-blue-600">{formatCurrency(m.mgtFeeRev)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">דמי הצלחה ({m.activeSuccessFee}%):</span>
                                        <span className="font-black text-blue-600">{formatCurrency(m.successFeeRev)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">דיסקורד ({m.discordUsers} מנויים):</span>
                                        <span className="font-black text-blue-600">{formatCurrency(m.discordRev)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">קורסים ({m.coursesSold} מכירות):</span>
                                        <span className="font-black text-blue-600">{formatCurrency(m.courseRev)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">קולמקס ושותפים:</span>
                                        <span className="font-black text-blue-600">{formatCurrency(m.totalColmexRev)}</span>
                                      </div>
                                      <div className="pt-6 border-t font-black flex justify-between text-blue-900 text-lg">
                                        <span>סה"כ הכנסה ברוטו:</span>
                                        <span>{formatCurrency(m.grossIncome)}</span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Expenses */}
                                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-red-100">
                                    <h4 className="text-xs font-black text-red-600 uppercase mb-6 flex items-center gap-2 border-b pb-4 tracking-widest">
                                      <FaReceipt /> פירוט הוצאות ותפעול
                                    </h4>
                                    <div className="space-y-4">
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">משכורת 1:</span>
                                        <span className="font-black text-red-500">-{formatCurrency(m.salary1)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">משכורת 2:</span>
                                        <span className="font-black text-red-500">-{formatCurrency(m.salary2)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">משכורת 3:</span>
                                        <span className="font-black text-red-500">-{formatCurrency(m.salary3)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-100">
                                        <span className="text-gray-500 font-bold">שיווק:</span>
                                        <span className="font-black text-red-500">-{formatCurrency(m.marketing)}</span>
                                      </div>
                                      <div className="pt-6 border-t font-black flex justify-between text-red-900 text-lg">
                                        <span>סה"כ תפעול:</span>
                                        <span>-{formatCurrency(m.totalExp)}</span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Summary */}
                                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                                    <h4 className="text-xs font-black text-gray-600 uppercase mb-6 flex items-center gap-2 border-b pb-4 tracking-widest">
                                      <FaCoins /> מדדי רווח ומיסוי
                                    </h4>
                                    <div className="space-y-4">
                                      <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold">מע"מ משוער (17%):</span>
                                        <span className="font-black text-gray-700">-{formatCurrency(m.vatAmount)}</span>
                                      </div>
                                      <div className="flex justify-between items-center text-xs pb-4 border-b border-gray-100">
                                        <span className="text-gray-500 font-bold">מס חברות משוער (23%):</span>
                                        <span className="font-black text-gray-700">-{formatCurrency(m.incomeTax)}</span>
                                      </div>

                                      <div className="bg-gray-900 text-white p-5 rounded-2xl shadow-lg mt-4">
                                        <div className="text-[10px] opacity-60 font-bold uppercase mb-1">רווח נקי חודשי סופי:</div>
                                        <div className="text-2xl font-black text-blue-400">{formatCurrency(m.netProfit)}</div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </motion.div>
          )}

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
