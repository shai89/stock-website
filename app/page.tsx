'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBook,
  FaChartLine,
  FaShieldAlt,
  FaLightbulb,
  FaGraduationCap,
  FaUsers,
  FaBriefcase,
  FaChartBar,
  FaRocket,
  FaArrowLeft,
} from 'react-icons/fa';
import { fadeInUp, staggerContainer, slideInRight, slideInLeft } from '@/lib/animations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/sections/Section';
import TrackRecord from '@/components/sections/TrackRecord';
import FeaturedIn from '@/components/sections/FeaturedIn';
import CommunityStats from '@/components/sections/CommunityStats';
import EmailCapture from '@/components/sections/EmailCapture';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';
import Link from 'next/link';

export default function HomePage() {
  const coursePrograms = [
    {
      icon: FaBook,
      title: 'קורס למתחילים',
      description: 'בנה בסיס חזק בהבנת שוק ההון, ניתוח טכני ופונדמנטלי',
      href: '/courses/beginner',
      modules: 6,
      duration: '12 שעות',
    },
    {
      icon: FaChartLine,
      title: 'קורס מתקדם',
      description: 'אסטרטגיות מסחר מתקדמות, אופציות ופיוצ\'רס',
      href: '/courses/advanced',
      modules: 8,
      duration: '16 שעות',
      comingSoon: true,
    },
    {
      icon: FaRocket,
      title: 'מסלול מלא',
      description: 'חבילה מלאה הכוללת את שני הקורסים + ליווי אישי',
      href: '/courses/complete',
      modules: 14,
      duration: '28 שעות',
      comingSoon: true,
    },
  ];

  const whoIsThisFor = [
    {
      icon: FaBriefcase,
      title: 'משקיעים מתחילים',
      description: 'אידיאלי עבור מי שרק מתחיל ורוצה לבנות בסיס חזק בהבנת שוק ההון',
    },
    {
      icon: FaChartBar,
      title: 'סוחרים ביניים',
      description: 'מושלם למי שיש לו ידע בסיסי ורוצה לשפר את הכישורים ואת התוצאות',
    },
    {
      icon: FaUsers,
      title: 'אנשי מקצוע',
      description: 'נהדר למי שמחפש להרחיב את האסטרטגיות ולהגדיל את התיק',
    },
    {
      icon: FaGraduationCap,
      title: 'סטודנטים',
      description: 'מתאים לסטודנטים שרוצים להתחיל להשקיע כבר עכשיו',
    },
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white overflow-hidden">
        <Container className="max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="order-2 md:order-1"
            >
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[var(--color-text-primary)] leading-[1.2] font-[family-name:var(--font-rubik)]"
                variants={slideInRight}
              >
                הדרך שלך להצלחה{' '}
                <span className="text-[var(--color-primary)]">בשוק ההון</span>
              </motion.h1>

              <motion.p
                className="text-base md:text-lg text-[var(--color-text-secondary)] mb-6 leading-relaxed"
                variants={slideInRight}
              >
                קורסים מקצועיים, קהילה תומכת וכלים מתקדמים - כל מה שצריך כדי להתחיל לסחור בביטחון ולבנות עתיד פיננסי יציב
              </motion.p>

              <motion.div className="flex flex-wrap gap-4" variants={fadeInUp}>
                <Link href="/courses/beginner">
                  <Button variant="primary" size="lg">
                    התחל ללמוד עכשיו
                    <FaArrowLeft className="mr-2" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  צפה בתוכניות
                </Button>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              className="order-1 md:order-2"
              variants={slideInLeft}
              initial="initial"
              animate="animate"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="text-7xl md:text-8xl mb-4">📈</div>
                    <p className="text-xl md:text-2xl font-bold font-[family-name:var(--font-rubik)]">
                      טרייד טק AI
                    </p>
                    <p className="text-sm md:text-base opacity-90 mt-2">
                      למד לסחור כמו מקצוען
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Course Programs Section */}
      <Section
        id="courses"
        title="תוכניות הלימוד שלנו"
        subtitle="בחר את המסלול המתאים לך - מקורס למתחילים ועד מסלול מלא עם ליווי אישי"
        className="bg-[var(--color-bg-primary)]"
      >
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Grid cols={3}>
            {coursePrograms.map((program, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <div className="relative bg-white border-2 border-gray-200 rounded-xl p-6 h-full flex flex-col hover:border-[var(--color-primary)] transition-all group">
                  {program.comingSoon && (
                    <div className="absolute -top-3 left-4 bg-[var(--color-primary)] text-white text-xs px-3 py-1 rounded-full font-bold">
                      בקרוב
                    </div>
                  )}
                  <div className="w-14 h-14 mb-4 bg-[var(--color-accent)] rounded-xl flex items-center justify-center">
                    <program.icon className="text-2xl text-[var(--color-primary)]" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 font-[family-name:var(--font-rubik)]">
                    {program.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] mb-4 flex-1 text-sm leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] mb-4 pt-3 border-t-2 border-gray-100">
                    <span>📚 {program.modules} מודולים</span>
                    <span>⏱️ {program.duration}</span>
                  </div>
                  {!program.comingSoon ? (
                    <Link href={program.href}>
                      <Button variant="primary" size="sm" className="w-full">
                        למידע נוסף
                        <FaArrowLeft className="mr-2 text-sm" />
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" size="sm" className="w-full" disabled>
                      בקרוב
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </Grid>
        </motion.div>
      </Section>

      {/* Who Is This For Section */}
      <Section
        title="למי התוכניות מיועדות?"
        subtitle="התוכניות שלנו מיועדות לכל מי שרוצה ללמוד לסחור בשווקים ולהשיג צמיחה פיננסית"
        className="bg-[var(--color-bg-secondary)]"
      >
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Grid cols={4} gap={6}>
            {whoIsThisFor.map((item, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <div className="text-center bg-white border-2 border-gray-200 rounded-xl p-6 h-full hover:border-gray-300 transition-all">
                  <div className="w-14 h-14 mx-auto mb-4 bg-[var(--color-accent)] rounded-full flex items-center justify-center">
                    <item.icon className="text-2xl text-[var(--color-primary)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2 font-[family-name:var(--font-rubik)]">
                    {item.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </Grid>
        </motion.div>
      </Section>

      {/* Track Record & Testimonials */}
      <TrackRecord />

      {/* Featured In */}
      <FeaturedIn />

      {/* Community Stats */}
      <CommunityStats />

      {/* Email Capture CTA */}
      <EmailCapture />

      <Footer />
    </>
  );
}
