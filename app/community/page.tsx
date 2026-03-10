'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaDiscord,
  FaCheckCircle,
  FaTimes,
  FaCrown,
  FaStar,
  FaRocket,
  FaUsers,
  FaChartLine,
  FaVideo,
  FaComments,
  FaGraduationCap,
  FaArrowLeft,
  FaShieldAlt,
  FaBolt,
  FaHeadset,
  FaNewspaper,
  FaBook,
  FaChartBar,
} from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Section from '@/components/sections/Section';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { siteConfig } from '@/config/site';

// --- Plan Data ---

const YEARLY_DISCOUNT = 0.15; // 15% discount

const plans = [
  {
    id: 'basic',
    name: 'בסיסי',
    tagline: 'ההתחלה המושלמת',
    price: 120,
    yearlyPrice: Math.round(120 * 12 * (1 - YEARLY_DISCOUNT)),
    period: '/חודש',
    icon: FaStar,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
    borderColor: 'border-blue-200',
    bgAccent: 'bg-blue-50',
    textAccent: 'text-blue-600',
    popular: false,
    features: [
      'שירותי הדיסקורד הפרטי שלנו',
      'חדשות הבורסה - כל יום מסחר לפני פתיחת המסחר',
      'ערוץ הדרכות - ללימוד ולשיפור בשוק ההון',
      'סט אפים מעניינים (סווינגים) - שעולים לאורך השבוע',
      'לייב קהילה סגור חודשי בנושאים משתנים',
      'סרטון יומי',
    ],
  },
  {
    id: 'extended',
    name: 'מורחב',
    tagline: 'הכלים שיתנו לך יתרון',
    price: 190,
    yearlyPrice: Math.round(190 * 12 * (1 - YEARLY_DISCOUNT)),
    period: '/חודש',
    icon: FaRocket,
    color: 'indigo',
    gradient: 'from-indigo-500 to-purple-600',
    borderColor: 'border-indigo-200',
    bgAccent: 'bg-indigo-50',
    textAccent: 'text-indigo-600',
    popular: true,
    features: [
      'כל מה שבמסלול מתקדם',
      'מנוי לאתר - גישה מלאה לכל התכנים והכלים',
      'אלגוריתם סבב סקטוריאלי - תזמון חכם בין סקטורים',
      'לייב שבועי "המניות שלכם" - ניתוח אישי של התיק שלכם בשידור חי',
      'ערוצי שיחות וגרפים ייעודיים למסלולים מורחב ומתקדם',
      'תוכן פרימיום מתום לי ביספוק ואחרים',
      'בלעדי לקהילה: קורס לימוד אופציות',
      'הצטרפות לשרתי טראדיטיקס',
      'אלגוריתם דירוג חברות - זיהוי ההזדמנויות הטובות ביותר בשוק',
      'בחינת תיק ע"י אלגוריתם AI (92% דיוק)',
    ],
  },
  {
    id: 'advanced',
    name: 'מתקדם',
    tagline: 'החבילה המלאה',
    price: 180,
    yearlyPrice: Math.round(180 * 12 * (1 - YEARLY_DISCOUNT)),
    period: '/חודש',
    icon: FaCrown,
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    borderColor: 'border-amber-200',
    bgAccent: 'bg-amber-50',
    textAccent: 'text-amber-600',
    popular: false,
    features: [
      'כל מה שבמסלול בסיסי',
      'בלעדי לקהילה: קורס לימוד אופציות',
      'הצטרפות לשרתי טראדיטיקס',
    ],
  },
];

// --- Comparison Table ---

interface ComparisonFeature {
  label: string;
  basic: boolean;
  extended: boolean;
  advanced: boolean;
}

const comparisonFeatures: ComparisonFeature[] = [
  { label: 'שירותי הדיסקורד הפרטי שלנו', basic: true, extended: true, advanced: true },
  { label: 'חדשות הבורסה - כל יום מסחר לפני פתיחת המסחר', basic: true, extended: true, advanced: true },
  { label: 'ערוץ הדרכות - ללימוד ולשיפור בשוק ההון', basic: true, extended: true, advanced: true },
  { label: 'סט אפים מעניינים (סווינגים) - שעולים לאורך השבוע', basic: true, extended: true, advanced: true },
  { label: 'לייב קהילה סגור חודשי בנושאים משתנים', basic: true, extended: true, advanced: true },
  { label: 'סרטון יומי', basic: true, extended: true, advanced: true },
  { label: 'מנוי לאתר - גישה מלאה לכל התכנים והכלים', basic: false, extended: true, advanced: true },
  { label: 'אלגוריתם סבב סקטוריאלי - תזמון חכם בין סקטורים', basic: false, extended: true, advanced: true },
  { label: 'לייב שבועי "המניות שלכם" - ניתוח אישי של התיק שלכם בשידור חי', basic: false, extended: true, advanced: true },
  { label: 'ערוצי שיחות וגרפים ייעודיים למסלולים מורחב ומתקדם', basic: false, extended: true, advanced: true },
  { label: 'תוכן פרימיום מתום לי ביספוק ואחרים', basic: false, extended: true, advanced: true },
  { label: 'בלעדי לקהילה: קורס לימוד אופציות', basic: false, extended: true, advanced: true },
  { label: 'הצטרפות לשרתי טראדיטיקס', basic: false, extended: true, advanced: true },
  { label: 'אלגוריתם דירוג חברות - זיהוי ההזדמנויות הטובות ביותר בשוק', basic: false, extended: true, advanced: false },
  { label: 'בחינת תיק ע"י אלגוריתם AI (92% דיוק)', basic: false, extended: true, advanced: false },
];

// --- Stats ---

const stats = [
  { icon: FaUsers, value: '500+', label: 'חברי קהילה פעילים' },
  { icon: FaVideo, value: '50+', label: 'שידורים חיים בחודש' },
  { icon: FaChartLine, value: '24/7', label: 'ערוצי מסחר פעילים' },
  { icon: FaComments, value: '10K+', label: 'הודעות בחודש' },
];

// --- Page ---

export default function CommunityPage() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#111640] to-[#0d1233]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-3xl" />
        </div>
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center text-white max-w-4xl mx-auto"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 px-5 py-2 rounded-full mb-6 text-sm font-semibold"
            >
              <FaDiscord className="text-[#5865F2]" />
              <span>קהילת דיסקורד פרטית</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-6 font-[family-name:var(--font-rubik)] leading-tight"
            >
              הקהילה שתשנה את{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">דרך המסחר</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-blue-500/20 rounded-full -z-0" />
              </span>{' '}
              שלכם
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              הצטרפו לקהילת הסוחרים והמשקיעים הפעילה ביותר בישראל.
              קבלו גישה לניתוחים יומיים, שידורים חיים, סט אפים וליווי צמוד מקצועי.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => window.open(siteConfig.links.discord, '_blank')}
                className="gap-3 text-lg px-10"
              >
                <FaDiscord className="text-2xl" />
                <span>הצטרף עכשיו</span>
                <FaArrowLeft />
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                  <stat.icon className="text-blue-400 text-xl mx-auto mb-2" />
                  <div className="text-2xl font-black font-[family-name:var(--font-rubik)]">{stat.value}</div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* What You Get */}
      <Section
        title="מה תקבלו בקהילה?"
        subtitle="כל מה שצריך כדי להתחיל לסחור ולהשקיע בצורה מקצועית, מרוכז במקום אחד"
        className="bg-white"
      >
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { icon: FaNewspaper, title: 'חדשות הבורסה', desc: 'כל יום מסחר לפני הפתיחה - סיכום של כל מה שחשוב, ישירות לערוץ הדיסקורד', color: 'text-blue-500', bg: 'bg-blue-50' },
            { icon: FaChartBar, title: 'סט אפים שבועיים', desc: 'סווינגים ורעיונות מסחר שעולים לאורך השבוע - מניות, מדדים ועוד', color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { icon: FaVideo, title: 'לייב קהילתי', desc: 'שידור חי חודשי/שבועי בנושאים משתנים - ניתוח שוק, Q&A ולמידה מעשית', color: 'text-purple-500', bg: 'bg-purple-50' },
            { icon: FaGraduationCap, title: 'ערוץ הדרכות', desc: 'ספריית תוכן מתרחבת ללימוד ושיפור בשוק ההון - מתחילים ומתקדמים', color: 'text-indigo-500', bg: 'bg-indigo-50' },
            { icon: FaBolt, title: 'סרטון יומי', desc: 'כל יום תוכן חדש וייחודי - ניתוחים, תובנות וטיפים לסוחרים', color: 'text-amber-500', bg: 'bg-amber-50' },
            { icon: FaHeadset, title: 'תמיכה וליווי', desc: 'קהילה תומכת עם גישה ישירה לצוות - תמיד יש מי שיעזור', color: 'text-rose-500', bg: 'bg-rose-50' },
          ].map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-gray-200 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className={`text-xl ${item.color}`} />
              </div>
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2 font-[family-name:var(--font-rubik)]">{item.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Pricing Plans */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
        <Container className="max-w-7xl">
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
              בחרו את המסלול שלכם
            </h2>
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-8">
              שלושה מסלולים שמתאימים לכל רמה - מתחילים, מתקדמים ומקצוענים
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm font-bold transition-colors ${!isYearly ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}>
                חודשי
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className={`relative w-16 h-8 rounded-full transition-all duration-300 ${isYearly ? 'bg-gradient-to-r from-emerald-500 to-green-500 shadow-lg shadow-emerald-500/30' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${isYearly ? 'left-1' : 'left-9'}`} />
              </button>
              <span className={`text-sm font-bold transition-colors ${isYearly ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}>
                שנתי
              </span>
              {isYearly && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg"
                >
                  חסכו 15%
                </motion.span>
              )}
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={fadeInUp}
                className={`relative bg-white rounded-3xl border-2 ${plan.popular ? 'border-amber-300 shadow-xl shadow-amber-100/50 scale-[1.02]' : plan.borderColor + ' shadow-sm'} overflow-hidden transition-all duration-300 hover:shadow-xl group`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-center text-xs font-black py-2 uppercase tracking-widest">
                    הכי פופולרי
                  </div>
                )}
                <div className={`p-8 ${plan.popular ? 'pt-14' : ''}`}>
                  {/* Plan Header */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                    <plan.icon className="text-white text-xl" />
                  </div>
                  <h3 className="text-2xl font-black text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">{plan.name}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1 mb-6">{plan.tagline}</p>

                  {/* Price */}
                  <div className="mb-8">
                    {isYearly ? (
                      <>
                        <div className="flex items-baseline gap-1">
                          <span className="text-5xl font-black text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                            {Math.round(plan.yearlyPrice / 12)}
                          </span>
                          <span className="text-lg font-bold text-[var(--color-text-muted)]">&#8362;</span>
                          <span className="text-sm text-[var(--color-text-muted)]">/חודש</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm text-[var(--color-text-muted)] line-through">{plan.price * 12}&#8362;</span>
                          <span className="text-sm font-bold text-emerald-600">{plan.yearlyPrice}&#8362; לשנה</span>
                          <span className="bg-emerald-100 text-emerald-700 text-xs font-black px-2 py-0.5 rounded-full">
                            -{YEARLY_DISCOUNT * 100}%
                          </span>
                        </div>
                        <p className="text-xs text-emerald-600 font-bold mt-1">
                          חיסכון של {plan.price * 12 - plan.yearlyPrice}&#8362; בשנה!
                        </p>
                      </>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-black text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">{plan.price}</span>
                        <span className="text-lg font-bold text-[var(--color-text-muted)]">&#8362;</span>
                        <span className="text-sm text-[var(--color-text-muted)]">/חודש</span>
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    size="md"
                    onClick={() => window.open(siteConfig.links.discord, '_blank')}
                    className="w-full gap-2 mb-8"
                  >
                    <FaDiscord className="text-lg" />
                    <span>הצטרף עכשיו</span>
                  </Button>

                  {/* Features */}
                  <div className="space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <FaCheckCircle className={`${plan.textAccent} mt-0.5 flex-shrink-0`} />
                        <span className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0a0e27] via-[#111640] to-[#0d1233]">
        <Container className="max-w-5xl">
          <motion.div
            className="text-center mb-12"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 font-[family-name:var(--font-rubik)]">
              השוואה בין מסלולי הקהילה השונים
            </h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInUp}
            className="overflow-x-auto"
          >
            <table className="w-full border-collapse" dir="rtl">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-right p-4 text-sm font-bold text-white/60 min-w-[250px]">תכונה</th>
                  <th className="p-4 text-center text-sm font-bold text-blue-400 min-w-[120px]">בסיסי</th>
                  <th className="p-4 text-center text-sm font-bold text-amber-400 min-w-[120px]">מתקדם</th>
                  <th className="p-4 text-center text-sm font-bold text-indigo-400 min-w-[120px]">מורחב</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 text-sm text-white/80 leading-relaxed">{feature.label}</td>
                    <td className="p-4 text-center">
                      {feature.basic ? (
                        <FaCheckCircle className="text-emerald-400 mx-auto text-lg" />
                      ) : (
                        <FaTimes className="text-red-400/60 mx-auto text-sm" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {feature.advanced ? (
                        <FaCheckCircle className="text-emerald-400 mx-auto text-lg" />
                      ) : (
                        <FaTimes className="text-red-400/60 mx-auto text-sm" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {feature.extended ? (
                        <FaCheckCircle className="text-emerald-400 mx-auto text-lg" />
                      ) : (
                        <FaTimes className="text-red-400/60 mx-auto text-sm" />
                      )}
                    </td>
                  </tr>
                ))}
                {/* Price Row */}
                <tr className="border-t-2 border-white/10">
                  <td className="p-5 text-sm font-bold text-white">
                    מחיר חודשי
                    {isYearly && <span className="block text-xs text-emerald-400 font-bold mt-1">בחיוב שנתי (15% הנחה)</span>}
                  </td>
                  {[
                    { price: 120, yearlyPrice: plans[0].yearlyPrice, color: 'text-blue-400' },
                    { price: 180, yearlyPrice: plans[2].yearlyPrice, color: 'text-amber-400' },
                    { price: 190, yearlyPrice: plans[1].yearlyPrice, color: 'text-indigo-400' },
                  ].map((col, i) => (
                    <td key={i} className="p-5 text-center">
                      {isYearly ? (
                        <>
                          <span className="text-sm text-white/40 line-through block">{col.price}&#8362;</span>
                          <span className={`text-2xl font-black ${col.color} font-[family-name:var(--font-rubik)]`}>
                            {Math.round(col.yearlyPrice / 12)}&#8362;
                          </span>
                        </>
                      ) : (
                        <span className={`text-2xl font-black ${col.color} font-[family-name:var(--font-rubik)]`}>
                          {col.price}&#8362;
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </motion.div>
        </Container>
      </section>

      {/* Final CTA - Plan Cards */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0d1233] to-[#0a0e27]">
        <Container className="max-w-5xl">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-rubik)]">
                מוכנים להצטרף להצלחה?
              </h2>
              <p className="text-base text-white/60 max-w-xl mx-auto">
                בחרו את המסלול שהכי מתאים לכם והתחילו את המסע שלכם עוד היום.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* מתקדם */}
              <motion.div
                variants={fadeInUp}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.08] transition-all"
              >
                <h3 className="text-xl font-bold text-white mb-1 text-center font-[family-name:var(--font-rubik)]">השקעות מתקדם</h3>
                <p className="text-sm text-white/50 text-center mb-4">החבילה המלאה</p>
                <p className="text-sm font-bold text-purple-400 mb-2 text-center">למי זה מתאים?</p>
                <p className="text-xs text-white/60 leading-relaxed mb-6 text-center">
                  משקיע ארוך טווח + סוחר סווינג + טריידר יומי. כולל גישה מלאה לכלי ה-TRADITICS.
                </p>
                <button
                  onClick={() => window.open(siteConfig.links.discord, '_blank')}
                  className="w-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold py-3 px-6 rounded-xl transition-all text-sm mb-6"
                >
                  <div>הצטרפו למתקדם</div>
                  {isYearly ? (
                    <>
                      <div className="text-xs text-white/40 line-through mt-1">&#8362;180/חודש</div>
                      <div className="text-lg font-black font-[family-name:var(--font-rubik)]">&#8362;{Math.round(plans[2].yearlyPrice / 12)}/חודש</div>
                      <div className="text-xs text-emerald-400 font-bold">&#8362;{plans[2].yearlyPrice} לשנה | חיסכון &#8362;{180 * 12 - plans[2].yearlyPrice}</div>
                    </>
                  ) : (
                    <div className="text-lg font-black font-[family-name:var(--font-rubik)] mt-1">&#8362;180/חודש</div>
                  )}
                </button>
                <div className="space-y-3 border-t border-white/10 pt-6">
                  {[
                    'כל מה שבמסלול בסיסי',
                    'בלעדי לקהילה: קורס לימוד אופציות',
                    'הצטרפות לשרתי טראדיטיקס',
                  ].map((f) => (
                    <div key={f} className="flex items-start gap-2.5">
                      <FaCheckCircle className="text-emerald-400 mt-0.5 flex-shrink-0 text-sm" />
                      <span className="text-xs text-white/70 leading-relaxed">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* מורחב - recommended, larger */}
              <motion.div
                variants={fadeInUp}
                className="relative bg-white/5 border-2 border-purple-500/50 rounded-2xl p-8 md:scale-105 hover:bg-white/[0.08] transition-all"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-xs font-black px-5 py-1.5 rounded-full uppercase tracking-wider">
                  המסלול המומלץ
                </div>
                <h3 className="text-xl font-bold text-white mb-1 text-center font-[family-name:var(--font-rubik)]">השקעות מורחב 2026</h3>
                <p className="text-sm text-white/50 text-center mb-4">הכלים שיתנו לך יתרון</p>
                <p className="text-sm font-bold text-purple-400 mb-2 text-center">למי זה מתאים?</p>
                <p className="text-xs text-white/60 leading-relaxed mb-2 text-center">
                  משקיע ארוך טווח + סוחר סווינג + גישה לאלגוריתמים ולייב שבועי
                </p>
                <p className="text-xs text-purple-400 font-bold mb-6 text-center">החבילה המומלצת להתחיל איתה!</p>
                <button
                  onClick={() => window.open(siteConfig.links.discord, '_blank')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all text-sm shadow-lg shadow-purple-500/25 mb-6"
                >
                  <div>הצטרפו למורחב</div>
                  {isYearly ? (
                    <>
                      <div className="text-xs text-white/40 line-through mt-1">&#8362;190/חודש</div>
                      <div className="text-lg font-black font-[family-name:var(--font-rubik)]">&#8362;{Math.round(plans[1].yearlyPrice / 12)}/חודש</div>
                      <div className="text-xs text-emerald-300 font-bold">&#8362;{plans[1].yearlyPrice} לשנה | חיסכון &#8362;{190 * 12 - plans[1].yearlyPrice}</div>
                    </>
                  ) : (
                    <div className="text-lg font-black font-[family-name:var(--font-rubik)] mt-1">&#8362;190/חודש</div>
                  )}
                </button>
                <div className="space-y-3 border-t border-white/10 pt-6">
                  {[
                    'כל מה שבמסלול מתקדם',
                    'מנוי לאתר - גישה מלאה לכל התכנים והכלים',
                    'אלגוריתם סבב סקטוריאלי - תזמון חכם בין סקטורים',
                    'לייב שבועי "המניות שלכם" - ניתוח אישי של התיק שלכם בשידור חי',
                    'ערוצי שיחות וגרפים ייעודיים למסלולים מורחב ומתקדם',
                    'תוכן פרימיום מתום לי ביספוק ואחרים',
                    'בלעדי לקהילה: קורס לימוד אופציות',
                    'הצטרפות לשרתי טראדיטיקס',
                    'אלגוריתם דירוג חברות - זיהוי ההזדמנויות הטובות ביותר בשוק',
                    'בחינת תיק ע"י אלגוריתם AI (92% דיוק)',
                  ].map((f) => (
                    <div key={f} className="flex items-start gap-2.5">
                      <FaCheckCircle className="text-emerald-400 mt-0.5 flex-shrink-0 text-sm" />
                      <span className="text-xs text-white/70 leading-relaxed">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* בסיסי */}
              <motion.div
                variants={fadeInUp}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.08] transition-all"
              >
                <h3 className="text-xl font-bold text-white mb-1 text-center font-[family-name:var(--font-rubik)]">השקעות בסיסי</h3>
                <p className="text-sm text-white/50 text-center mb-4">ההתחלה המושלמת</p>
                <p className="text-sm font-bold text-purple-400 mb-2 text-center">למי זה מתאים?</p>
                <p className="text-xs text-white/60 leading-relaxed mb-6 text-center">
                  משקיע ארוך טווח + תמיכה בערוץ
                </p>
                <button
                  onClick={() => window.open(siteConfig.links.discord, '_blank')}
                  className="w-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold py-3 px-6 rounded-xl transition-all text-sm mb-6"
                >
                  <div>הצטרפו לבסיסי</div>
                  {isYearly ? (
                    <>
                      <div className="text-xs text-white/40 line-through mt-1">&#8362;120/חודש</div>
                      <div className="text-lg font-black font-[family-name:var(--font-rubik)]">&#8362;{Math.round(plans[0].yearlyPrice / 12)}/חודש</div>
                      <div className="text-xs text-emerald-400 font-bold">&#8362;{plans[0].yearlyPrice} לשנה | חיסכון &#8362;{120 * 12 - plans[0].yearlyPrice}</div>
                    </>
                  ) : (
                    <div className="text-lg font-black font-[family-name:var(--font-rubik)] mt-1">&#8362;120/חודש</div>
                  )}
                </button>
                <div className="space-y-3 border-t border-white/10 pt-6">
                  {[
                    'שירותי הדיסקורד הפרטי שלנו',
                    'חדשות הבורסה - כל יום מסחר לפני פתיחת המסחר',
                    'ערוץ הדרכות - ללימוד ולשיפור בשוק ההון',
                    'סט אפים מעניינים (סווינגים) - שעולים לאורך השבוע',
                    'לייב קהילה סגור חודשי בנושאים משתנים',
                    'סרטון יומי',
                  ].map((f) => (
                    <div key={f} className="flex items-start gap-2.5">
                      <FaCheckCircle className="text-emerald-400 mt-0.5 flex-shrink-0 text-sm" />
                      <span className="text-xs text-white/70 leading-relaxed">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
