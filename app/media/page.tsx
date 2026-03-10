'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaYoutube,
  FaTiktok,
  FaInstagram,
  FaPlay,
  FaArrowLeft,
  FaUsers,
  FaEye,
  FaHeart,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Section from '@/components/sections/Section';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { siteConfig } from '@/config/site';

// --- Platform Data ---

const platforms = [
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@tradetech-ai',
    icon: FaYoutube,
    color: '#FF0000',
    gradient: 'from-red-600 to-red-500',
    bgLight: 'bg-red-50',
    textColor: 'text-red-600',
    borderColor: 'border-red-200',
    link: siteConfig.links.youtube,
    description: 'ערוץ היוטיוב שלנו - ניתוחי שוק מעמיקים, הדרכות מסחר, סקירות שבועיות ותוכן חינוכי שיעזור לכם להבין את שוק ההון לעומק.',
    cta: 'הירשמו לערוץ',
    contentTypes: [
      { label: 'ניתוחי שוק שבועיים', desc: 'סקירה מקיפה של השוק כל שבוע' },
      { label: 'הדרכות מסחר', desc: 'לימוד אסטרטגיות ושיטות מסחר' },
      { label: 'סקירות מניות', desc: 'ניתוח מעמיק של מניות ספציפיות' },
      { label: 'Q&A עם הקהילה', desc: 'תשובות לשאלות הנפוצות שלכם' },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@tradetech.ai',
    icon: FaTiktok,
    color: '#000000',
    gradient: 'from-gray-900 to-gray-800',
    bgLight: 'bg-gray-50',
    textColor: 'text-gray-900',
    borderColor: 'border-gray-200',
    link: siteConfig.links.tiktok,
    description: 'תוכן קצר וקולע על שוק ההון - טיפים מהירים, הסברים פשוטים על מושגים מורכבים, ועדכוני שוק בפורמט שקל לעכל.',
    cta: 'עקבו אחרינו',
    contentTypes: [
      { label: 'טיפים יומיים', desc: 'תובנות מסחר ב-60 שניות' },
      { label: 'הסברים פשוטים', desc: 'מושגים מורכבים בשפה קלה' },
      { label: 'עדכוני שוק', desc: 'מה קורה בשוק עכשיו' },
      { label: 'טעויות נפוצות', desc: 'מה לא לעשות בשוק ההון' },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@tradetech.ai',
    icon: FaInstagram,
    color: '#E4405F',
    gradient: 'from-pink-500 via-purple-500 to-indigo-500',
    bgLight: 'bg-pink-50',
    textColor: 'text-pink-600',
    borderColor: 'border-pink-200',
    link: siteConfig.links.instagram,
    description: 'אינפוגרפיקות, סטוריז יומיים, ותוכן ויזואלי שמסביר את שוק ההון בצורה ברורה ומעניינת. עקבו כדי לא לפספס.',
    cta: 'עקבו אחרינו',
    contentTypes: [
      { label: 'אינפוגרפיקות', desc: 'מידע מורכב בעיצוב נגיש' },
      { label: 'סטוריז יומיים', desc: 'עדכונים חיים מהשוק' },
      { label: 'Reels', desc: 'תוכן קצר ודינמי על מסחר' },
      { label: 'מאחורי הקלעים', desc: 'הצצה לעולם המסחר שלנו' },
    ],
  },
];

// --- Page ---

export default function MediaPage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#111640] to-[#0d1233]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-red-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-pink-500/5 blur-3xl" />
          <div className="absolute top-0 left-1/2 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-3xl" />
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
              <FaPlay className="text-red-400" />
              <span>תוכן מקצועי בכל הפלטפורמות</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-6 font-[family-name:var(--font-rubik)] leading-tight"
            >
              עקבו אחרינו{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-400 to-purple-400">ברשתות החברתיות</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-red-500/20 rounded-full -z-0" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              תוכן חינוכי, ניתוחי שוק, טיפים למסחר ועוד - בכל פלטפורמה בסגנון שמתאים לה.
              הצטרפו לאלפים שכבר עוקבים אחרינו.
            </motion.p>

            {/* Platform Quick Links */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              {platforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition-all duration-300 px-6 py-3 rounded-2xl group"
                >
                  <platform.icon className="text-2xl" style={{ color: platform.color }} />
                  <span className="font-bold text-sm">{platform.name}</span>
                  <FaExternalLinkAlt className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Platform Sections */}
      {platforms.map((platform, index) => (
        <section
          key={platform.id}
          className={`py-16 md:py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-[var(--color-bg-secondary)]'}`}
        >
          <Container className="max-w-6xl">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:direction-rtl' : ''}`}
            >
              {/* Info Side */}
              <motion.div variants={fadeInUp} className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.gradient} flex items-center justify-center shadow-lg`}>
                    <platform.icon className="text-white text-2xl" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
                      {platform.name}
                    </h2>
                    <p className="text-sm text-[var(--color-text-muted)]">{platform.handle}</p>
                  </div>
                </div>

                <p className="text-base text-[var(--color-text-secondary)] leading-relaxed mb-8">
                  {platform.description}
                </p>

                <Button
                  variant="primary"
                  size="md"
                  onClick={() => window.open(platform.link, '_blank')}
                  className="gap-2"
                >
                  <platform.icon className="text-lg" />
                  <span>{platform.cta}</span>
                  <FaArrowLeft />
                </Button>
              </motion.div>

              {/* Content Types Grid */}
              <motion.div variants={fadeInUp} className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="grid grid-cols-2 gap-4">
                  {platform.contentTypes.map((content, i) => (
                    <div
                      key={content.label}
                      className={`${platform.bgLight} border ${platform.borderColor} rounded-2xl p-5 hover:shadow-md transition-all duration-300 group`}
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${platform.gradient} flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform`}>
                        <FaPlay className="text-white text-xs" />
                      </div>
                      <h4 className="text-sm font-bold text-[var(--color-text-primary)] mb-1 font-[family-name:var(--font-rubik)]">
                        {content.label}
                      </h4>
                      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                        {content.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </Container>
        </section>
      ))}

      {/* Embedded Content / CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0a0e27] via-[#111640] to-[#0d1233]">
        <Container className="max-w-4xl">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-rubik)]"
            >
              לא מפספסים שום דבר
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-base text-white/60 mb-12 max-w-xl mx-auto leading-relaxed"
            >
              עקבו אחרינו בכל הפלטפורמות וקבלו תוכן מותאם - מניתוחים מעמיקים ביוטיוב ועד טיפים מהירים בטיקטוק.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {platforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 group text-center"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.gradient} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <platform.icon className="text-white text-2xl" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-[family-name:var(--font-rubik)]">
                    {platform.name}
                  </h3>
                  <p className="text-xs text-white/50 mb-4">{platform.handle}</p>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-white/80 group-hover:text-white transition-colors">
                    <span>{platform.cta}</span>
                    <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
