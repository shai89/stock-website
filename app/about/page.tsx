'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaUsers,
  FaArrowLeft,
  FaLightbulb,
  FaHeart,
  FaShieldAlt,
  FaPaperPlane,
  FaHome,
} from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { siteConfig } from '@/config/site';

// ─── Story Section Items ──────────────────────────────────────────────────────

const storyItems = [
  {
    icon: FaHome,
    iconBg: 'bg-slate-700',
    title: 'מי אני?',
    body: 'אני יזם סדרתי, סוחר ומשקיע בשוק ההון והקריפטו מאז 2017, מתכנת ואיש משפחה.',
  },
  {
    icon: FaShieldAlt,
    iconBg: 'bg-slate-700',
    title: 'למה האתר הזה?',
    body: 'כשהתחלתי בתחום, לא היה מקום אחד שריכז את כל המידע בצורה שמתאימה לאסטרטגיות שלי. הייתי צריך לחפש, לשאול, לטעות ולהפסיד כסף בדרך. הקמתי את האתר הזה כדי שאתם לא תצטרכו לעבור את מה שעברתי – כאן הכל מסודר, ברור ונגיש.',
  },
  {
    icon: FaHeart,
    iconBg: 'bg-slate-700',
    title: 'מה מייחד אותי?',
    body: 'אני לא מנסה למכור לכם חלומות. בסוף צריך למידה, תרגול ובעיקר קהילה תומכת מסביבה. קחו את כל זה ביחד והתוצאות שלכם יהיו גבוהות מעל הממוצע.',
  },
];

// ─── Values ───────────────────────────────────────────────────────────────────

const values = [
  {
    icon: FaLightbulb,
    title: 'ידע מעשי',
    desc: 'לא תיאוריה יבשה – טיפים, תובנות וכלים שעובדים בפועל ומבוססים על ניסיון אמיתי.',
  },
  {
    icon: FaHeart,
    title: 'ליווי אישי',
    desc: 'אני כאן כדי לענות על שאלות, לעזור להתלבטויות ולתת לכם את המידע שאתם צריכים.',
  },
  {
    icon: FaShieldAlt,
    title: 'שקיפות מלאה',
    desc: 'כל המידע באתר מוצג בצורה ברורה וכנה. אני שם דגש על תמונה מלאה כדי שתוכלו לבחור נכון.',
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Header />

      {/* ── Hero ── */}
      <section className="pt-28 pb-20 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
        <Container>
          {/* Back link */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="flex justify-end mb-10"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors font-medium"
            >
              חזרה לדף הבית
              <FaArrowLeft className="text-xs" />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Text */}
            <motion.div variants={fadeInUp} className="order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] leading-tight mb-4">
                היי, אני{' '}
                <span className="text-[var(--color-primary)]">שי אברהם</span>
              </h1>
              <p className="text-lg font-semibold text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                יזם, סוחר, מרצה – ומעל הכל{' '}
                <strong className="text-[var(--color-text-primary)]">מת על עולם ההשקעות והמסחר</strong>
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
                הקמתי את האתר הזה כי אני מאמין שכל אחד יכול להצליח בתחום הזה –
                צריך רק את המידע הנכון.
              </p>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                {[
                  { icon: FaEnvelope, href: `mailto:shai@tradetech-ai.com`, bg: 'bg-blue-100 text-blue-600 hover:bg-blue-200' },
                  { icon: FaInstagram, href: 'https://instagram.com', bg: 'bg-pink-100 text-pink-600 hover:bg-pink-200' },
                  { icon: FaYoutube, href: siteConfig.links.youtube, bg: 'bg-red-100 text-red-600 hover:bg-red-200' },
                ].map(({ icon: Icon, href, bg }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-lg transition-colors ${bg}`}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Photo */}
            <motion.div variants={fadeInUp} className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                {/* Decorative blob behind photo */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[var(--color-accent)] to-blue-100 rotate-3 scale-105" />
                <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-[2rem] overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center shadow-xl">
                  {/* Placeholder – replace src with actual photo */}
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <div className="w-24 h-24 rounded-full bg-slate-300 flex items-center justify-center">
                      <span className="text-3xl font-bold text-slate-500 font-[family-name:var(--font-rubik)]">
                        ש.א
                      </span>
                    </div>
                    <span className="text-sm">תמונה תוצב כאן</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ── My Story ── */}
      <section className="py-20 bg-white">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl font-bold text-center text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] mb-14"
            >
              הסיפור שלי
            </motion.h2>

            <div className="max-w-2xl mx-auto space-y-6">
              {storyItems.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="flex gap-5 items-start bg-[var(--color-bg-secondary)] rounded-2xl p-6 border border-gray-100"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.iconBg}`}
                  >
                    <item.icon className="text-white text-lg" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--color-text-primary)] mb-1.5 font-[family-name:var(--font-rubik)]">
                      {item.title}
                    </h3>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">
                      {item.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ── Quote ── */}
      <section className="py-16 bg-[var(--color-bg-secondary)]">
        <Container>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <blockquote className="relative bg-white rounded-3xl shadow-sm border border-gray-100 px-10 py-12 overflow-hidden">
              {/* Decorative closing-quote watermark — bottom-left (RTL) */}
              <span
                className="absolute bottom-0 left-4 text-[11rem] leading-none font-serif text-[var(--color-primary)] opacity-[0.07] select-none pointer-events-none"
                aria-hidden
              >
                "
              </span>

              <p className="relative text-xl md:text-2xl font-semibold text-[var(--color-text-primary)] leading-relaxed font-[family-name:var(--font-rubik)] text-center">
                &ldquo;אני מאמין שרוב האנשים יכולים להצליח בתחום, צריך פה קור רוח, סבלנות, משמעת, מישהו שאכפת לו ממך וקהילה תומכת.&rdquo;
              </p>

              <footer className="mt-8 flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-[var(--color-primary)] opacity-40" />
                <span className="text-sm font-bold text-[var(--color-text-muted)] tracking-wide">
                  שי אברהם
                </span>
                <div className="h-px w-10 bg-[var(--color-primary)] opacity-40" />
              </footer>
            </blockquote>
          </motion.div>
        </Container>
      </section>

      {/* ── My Approach ── */}
      <section className="py-20 bg-white">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] mb-3">
                הגישה שלי
              </h2>
              <p className="text-[var(--color-text-secondary)]">הערכים שמנחים אותי בכל מה שאני עושה</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v) => (
                <motion.div
                  key={v.title}
                  variants={fadeInUp}
                  className="bg-[var(--color-bg-secondary)] rounded-2xl p-7 border border-gray-100 text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
                    <v.icon className="text-white text-xl" />
                  </div>
                  <h3 className="font-bold text-[var(--color-text-primary)] mb-2 font-[family-name:var(--font-rubik)]">
                    {v.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ── Community CTA ── */}
      <section className="py-10">
        <Container>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="bg-gradient-to-l from-emerald-500 to-emerald-600 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg"
          >
            <div className="text-white text-right">
              <p className="font-bold text-lg font-[family-name:var(--font-rubik)]">הצטרפו לקהילה</p>
              <p className="text-emerald-100 text-sm mt-0.5">שאלות, תובנות, ותמיכה הדדית בקבוצת הוואטסאפ</p>
            </div>
            <a
              href={siteConfig.links.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-emerald-600 font-bold px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors text-sm flex-shrink-0"
            >
              <FaUsers />
              הצטרפו עכשיו
            </a>
          </motion.div>
        </Container>
      </section>

      {/* ── Contact ── */}
      <section className="py-20 bg-gradient-to-b from-white to-[var(--color-bg-secondary)]">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] mb-3">
                צרו איתי קשר
              </h2>
              <p className="text-[var(--color-text-secondary)]">יש שאלה? רוצים להתייעץ? אני כאן בשבילכם</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">

              {/* Left: Contact options */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <p className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-4">
                  דרכים נוספות ליצור קשר
                </p>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/972500000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-emerald-500 text-white rounded-2xl p-4 hover:bg-emerald-600 transition-colors shadow-sm group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <FaWhatsapp className="text-xl" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">וואטסאפ</p>
                      <p className="text-emerald-100 text-xs">תגובה תוך דקות</p>
                    </div>
                  </div>
                  <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-semibold">
                    הכי מהיר
                  </span>
                </a>

                {/* Social grid */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: FaYoutube, label: 'יוטיוב', sub: 'סרטונים וטיפים', href: siteConfig.links.youtube, bg: 'bg-red-50 text-red-500 border-red-100' },
                    { icon: FaInstagram, label: 'אינסטגרם', sub: 'עקבו ושלחו הודעה', href: 'https://instagram.com', bg: 'bg-pink-50 text-pink-500 border-pink-100' },
                    { icon: FaEnvelope, label: 'מייל', sub: 'פנייה מפורטת', href: 'mailto:shai@tradetech-ai.com', bg: 'bg-blue-50 text-blue-500 border-blue-100' },
                  ].map(({ icon: Icon, label, sub, href, bg }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border text-center hover:shadow-sm transition-shadow ${bg}`}
                    >
                      <Icon className="text-2xl" />
                      <div>
                        <p className="text-xs font-bold text-[var(--color-text-primary)]">{label}</p>
                        <p className="text-[10px] text-[var(--color-text-muted)]">{sub}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Community group */}
                <div className="flex items-center justify-between bg-[var(--color-bg-secondary)] border border-gray-100 rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center">
                      <FaUsers className="text-white text-lg" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[var(--color-text-primary)]">קבוצת הקהילה</p>
                      <p className="text-xs text-[var(--color-text-muted)]">שאלות דחופות? הצטרפו לקבוצת הוואטסאפ</p>
                    </div>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-bold">
                    חינם
                  </span>
                </div>
              </motion.div>

              {/* Right: Contact form */}
              <motion.div variants={fadeInUp}>
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-7">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center text-white">
                      <FaPaperPlane className="text-sm" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                        שלחו לי הודעה
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)]">ואחזור אליכם תוך 24 שעות</p>
                    </div>
                  </div>

                  {submitted ? (
                    <div className="text-center py-10">
                      <div className="text-5xl mb-4">✅</div>
                      <p className="font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)] text-lg mb-1">
                        ההודעה נשלחה!
                      </p>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        אחזור אליכם בהקדם האפשרי
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                            שם מלא
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="השם שלך"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-3 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                            כתובת מייל
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="example@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full p-3 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] outline-none transition-all"
                            dir="ltr"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                          נושא הפנייה
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="במה אוכל לעזור?"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full p-3 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1.5">
                          הודעה
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="ספרו לי מה עובר עליכם..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full p-3 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] outline-none transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-l from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm"
                      >
                        <FaArrowLeft className="text-xs" />
                        שלח הודעה
                      </button>
                    </form>
                  )}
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
