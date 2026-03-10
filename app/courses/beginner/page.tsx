'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBook,
  FaChartLine,
  FaShieldAlt,
  FaLightbulb,
  FaGraduationCap,
  FaChartBar,
  FaUsers,
  FaBriefcase,
  FaCheckCircle,
  FaArrowLeft,
  FaRocket,
  FaAward,
  FaHeadset,
  FaBullseye,
  FaBrain,
  FaGift,
} from 'react-icons/fa';
import { fadeInUp, staggerContainer, slideInRight, slideInLeft } from '@/lib/animations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SyllabusModule from '@/components/course/SyllabusModule';
import FAQ from '@/components/course/FAQ';
import CourseOutcomes from '@/components/course/CourseOutcomes';
import CourseCTA from '@/components/course/CourseCTA';
import Section from '@/components/sections/Section';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';
import Image from 'next/image';

export default function BeginnerCoursePage() {
  const courseModules = [
    {
      moduleNumber: 1,
      title: 'איך שוק ההון באמת עובד',
      icon: FaBook,
      lessons: 5,
      duration: '1.5 שעות',
      topics: [
        'מה זה מניה, מדד ו-ETF',
        'איך כסף זורם בשוק',
        'סיכון מול תשואה',
        'השקעה מול מסחר',
        'טעויות נפוצות של מתחילים',
      ],
    },
    {
      moduleNumber: 2,
      title: 'פתיחת חשבון וביצוע קנייה ראשונה',
      icon: FaChartLine,
      lessons: 5,
      duration: '1.5 שעות',
      topics: [
        'בנק מול ברוקר',
        'עמלות ומה חשוב לבדוק',
        'סוגי פקודות (Market, Limit)',
        'קנייה ראשונה של נכס',
        'איך עוקבים אחרי ההשקעה',
      ],
    },
    {
      moduleNumber: 3,
      title: 'איך לבחור השקעות בצורה חכמה',
      icon: FaChartBar,
      lessons: 5,
      duration: '2 שעות',
      topics: [
        'מדדים מול מניות בודדות',
        'מה זה פיזור אמיתי',
        'בניית תיק ראשון',
        'טעויות בבניית תיק',
        'דוגמה לתיק בסיסי',
      ],
    },
    {
      moduleNumber: 4,
      title: 'קריאת גרפים למתחילים',
      icon: FaShieldAlt,
      lessons: 5,
      duration: '1.5 שעות',
      topics: [
        'מה זה מגמה',
        'רמות תמיכה והתנגדות',
        'ממוצעים נעים (SMA, EMA)',
        'זיהוי מצבים מסוכנים',
        'מתי לא להיכנס לעסקה',
      ],
    },
    {
      moduleNumber: 5,
      title: 'ניהול סיכונים ופסיכולוגיה',
      icon: FaLightbulb,
      lessons: 5,
      duration: '2 שעות',
      topics: [
        'כמה כסף להכניס להשקעה',
        'למה לא לשים את כל ההון במקום אחד',
        'התמודדות עם ירידות',
        'שליטה בפחד ו-FOMO',
        'בניית משמעת השקעתית',
      ],
    },
    {
      moduleNumber: 6,
      title: 'תרגול מעשי ותוכנית אישית',
      icon: FaGraduationCap,
      lessons: 5,
      duration: '1.5 שעות',
      topics: [
        'בניית תוכנית השקעה אישית',
        'סימולציית תיק',
        'בדיקה חודשית של ביצועים',
        'התאמות לאורך זמן',
        'תוכנית פעולה לשנה קדימה',
      ],
    },
  ];

  const whoIsThisFor = [
    {
      icon: FaBriefcase,
      title: 'משקיעים מתחילים',
      description: 'אין לך ניסיון קודם בשוק ההון? מעולה! הקורס בנוי בדיוק בשבילך - מהיסודות ועד המסחר הראשון',
    },
    {
      icon: FaChartBar,
      title: 'חוסכים לטווח ארוך',
      description: 'רוצה ללמוד לנהל את החסכונות שלך בצורה חכמה ולהשיג תשואות טובות יותר מהבנק',
    },
    {
      icon: FaUsers,
      title: 'עצמאים ובעלי עסקים',
      description: 'מחפש דרכים נוספות להשקיע את הרווחים ולבנות הון לעתיד באופן עצמאי',
    },
    {
      icon: FaGraduationCap,
      title: 'סטודנטים וצעירים',
      description: 'רוצה להתחיל להשקיע מוקדם ולנצל את יתרון הזמן לצמיחת ההון שלך',
    },
  ];

  const outcomes = [
    {
      icon: FaBullseye,
      title: 'הבנה מלאה של השוק',
      description: 'תבין איך שוק ההון עובד, מה משפיע על המחירים ואיך לקרוא את השוק',
    },
    {
      icon: FaChartLine,
      title: 'יכולת ניתוח עצמאית',
      description: 'תדע לנתח מניות ונכסים בעצמך, הן טכנית והן פונדמנטלית',
    },
    {
      icon: FaShieldAlt,
      title: 'ניהול סיכונים מקצועי',
      description: 'תלמד לנהל סיכונים ולהגן על ההון שלך מפני הפסדים גדולים',
    },
    {
      icon: FaBrain,
      title: 'חשיבה אסטרטגית',
      description: 'תפתח גישה שיטתית למסחר ותיק השקעות מותאם אישית',
    },
    {
      icon: FaRocket,
      title: 'יכולת פעולה מיידית',
      description: 'תהיה מוכן לבצע את העסקה הראשונה שלך בביטחון מלא',
    },
    {
      icon: FaAward,
      title: 'תעודת סיום',
      description: 'תקבל תעודת סיום שמעידה על הידע והכישורים שרכשת',
    },
  ];

  const faqItems = [
    {
      question: 'האם הקורס מתאים למתחילים לחלוטין?',
      answer: 'בהחלט! הקורס בנוי מהיסודות ומניח שאין לך ידע קודם. נתחיל מהמושגים הבסיסיים ביותר ונתקדם צעד אחר צעד עד שתרגיש בטוח לסחור בעצמך.',
    },
    {
      question: 'כמה זמן יש לי גישה לחומרי הקורס?',
      answer: 'הגישה לקורס היא לכל החיים! תוכל לחזור לחומרים מתי שתרצה, כולל עדכונים ותוספות שנעלה בעתיד.',
    },
    {
      question: 'האם יש אחריות להחזר כספי?',
      answer: 'כן, יש לנו מדיניות החזר כספי מלא של 30 יום. אם מסיבה כלשהי הקורס לא מתאים לך, נחזיר לך את הכסף ללא שאלות.',
    },
    {
      question: 'כמה זמן לוקח לסיים את הקורס?',
      answer: 'הקורס כולל כ-12 שעות של תוכן וידאו. רוב התלמידים מסיימים תוך 4-6 שבועות כשלומדים בקצב נוח של 2-3 שעות בשבוע.',
    },
    {
      question: 'האם יש תמיכה במהלך הקורס?',
      answer: 'כן! יש לנו תמיכה בוואטסאפ לשאלות טכניות וקבוצת לימוד ייעודית לתלמידי הקורס שבה אני עונה על שאלות בנושאי התוכן.',
    },
    {
      question: 'כמה כסף צריך כדי להתחיל לסחור?',
      answer: 'אפשר להתחיל עם סכומים קטנים של כמה מאות שקלים. הקורס כולל גם מדריך לסימולטור מסחר שבו תוכל לתרגל ללא סיכון כלל.',
    },
  ];

  const heroFeatures = [
    'למד את יסודות שוק ההון מאפס',
    'בנה תיק השקעות ראשון בביטחון',
    'הבן ניתוח טכני ופונדמנטלי',
    'נהל סיכונים כמו מקצוען',
  ];

  const scrollToCTA = () => {
    document.getElementById('course-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header />

      {/* Hero Section - Course Specific */}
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
              <motion.div
                className="inline-block bg-[var(--color-accent)] text-[var(--color-primary)] text-sm font-bold px-4 py-2 rounded-full mb-4"
                variants={fadeInUp}
              >
                קורס למתחילים
              </motion.div>

              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[var(--color-text-primary)] leading-[1.2] font-[family-name:var(--font-rubik)]"
                variants={slideInRight}
              >
                קורס שוק ההון למתחילים
              </motion.h1>

              <motion.p
                className="text-base md:text-lg text-[var(--color-text-secondary)] mb-6 leading-relaxed"
                variants={slideInRight}
              >
                התחל את המסע שלך לעצמאות פיננסית עם קורס מקיף שנבנה במיוחד למתחילים. בנה בסיס חזק והתחל לסחור בביטחון.
              </motion.p>

              <motion.ul className="space-y-3 mb-8" variants={staggerContainer}>
                {heroFeatures.map((feature, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-3 text-[var(--color-text-secondary)]"
                    variants={fadeInUp}
                  >
                    <FaCheckCircle className="text-[var(--color-primary)] flex-shrink-0" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeInUp}>
                <Button variant="primary" size="lg" onClick={scrollToCTA} className="px-8">
                  הרשמה לקורס
                  <FaArrowLeft className="mr-2" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Image/Visual */}
            <motion.div
              className="order-1 md:order-2"
              variants={slideInLeft}
              initial="initial"
              animate="animate"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="text-7xl md:text-8xl mb-4">📊</div>
                    <p className="text-xl md:text-2xl font-bold font-[family-name:var(--font-rubik)]">
                      קורס למתחילים
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <span>📚</span> 6 מודולים
                      </span>
                      <span className="flex items-center gap-1">
                        <span>⏱️</span> 12 שעות
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Course Syllabus Section */}
      <Section
        title="סילבוס מלא של הקורס"
        subtitle="6 מודולים מקיפים שיקחו אותך מאפס לסוחר בטוח. כל מודול כולל וידאו, חומרי עזר ותרגולים מעשיים"
        className="bg-[var(--color-bg-primary)]"
      >
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Grid cols={3}>
            {courseModules.map((module) => (
              <motion.div key={module.moduleNumber} variants={fadeInUp}>
                <SyllabusModule {...module} />
              </motion.div>
            ))}
          </Grid>
        </motion.div>
      </Section>

      {/* Who Is This For Section */}
      <Section
        title="למי הקורס מתאים?"
        subtitle="הקורס הזה נוצר במיוחד עבור אנשים שרוצים להתחיל להשקיע בשוק ההון בצורה חכמה ובטוחה"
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
                <div className="text-center bg-white border-2 border-gray-200 rounded-xl p-6 h-full hover:border-[var(--color-primary)] transition-all">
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

      {/* Course Outcomes */}
      <CourseOutcomes
        title="מה תשיג בסיום הקורס?"
        subtitle="בסוף הקורס תהיה מצויד בכל הכלים והידע שאתה צריך כדי להתחיל לסחור בביטחון"
        outcomes={outcomes}
      />

      {/* Bonus Section */}
      <section className="py-16 md:py-24 bg-[var(--color-bg-secondary)]">
        <Container className="max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
            {/* Image - Left side (appears first on mobile) */}
            <motion.div
              className="order-1 md:order-2"
              variants={slideInLeft}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="relative w-full h-full min-h-[400px] md:min-h-full rounded-2xl overflow-hidden">
                <Image
                  src="/BonusBackground3.png"
                  alt="חבילת הפרימיום - קורס וקהילה"
                  fill
                  className="object-contain object-center"
                />
              </div>
            </motion.div>

            {/* Content - Right side */}
            <motion.div
              className="order-2 md:order-1 bg-white rounded-2xl border-2 border-[var(--color-primary)] p-8 md:p-10"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInRight}
            >
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-[var(--color-accent)] rounded-full mb-4">
                  <FaGift className="text-2xl text-[var(--color-primary)]" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-2 font-[family-name:var(--font-rubik)]">
                  בונוס מיוחד לבוגרי הקורס
                </h2>
                <p className="text-[var(--color-text-secondary)]">
                  כל בוגר קורס מקבל:
                </p>
              </div>

              <motion.ul
                className="space-y-3 mb-6"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {[
                  'חודש גישה חינם לקהילה הסגורה',
                  'אפשרות להתייעץ ולקבל רעיונות בזמן אמת',
                  'מערכת איתותים מסודרת עם ניהול סיכון',
                  'מפגשי Q&A חיים',
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-3 text-[var(--color-text-primary)]"
                    variants={fadeInUp}
                  >
                    <FaCheckCircle className="text-[var(--color-primary)] flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.p
                className="text-base md:text-lg font-bold text-[var(--color-primary)] mb-6"
                variants={fadeInUp}
              >
                הקורס נותן לך בסיס. הקהילה נותנת לך סביבה לצמוח.
              </motion.p>

              <motion.div variants={fadeInUp}>
                <Button variant="primary" size="md" onClick={scrollToCTA}>
                  הצטרף עכשיו לקורס
                  <FaArrowLeft className="mr-2" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <FAQ
        title="שאלות נפוצות"
        subtitle="כל מה שרצית לדעת על הקורס"
        items={faqItems}
      />

      {/* Final CTA */}
      <div id="course-cta">
        <CourseCTA
          title="מוכן להתחיל את המסע שלך?"
          subtitle="הצטרף לאלפי תלמידים שכבר לקחו את הצעד הראשון לעצמאות פיננסית"
          buttonText="הרשמה לקורס"
          onButtonClick={() => {
            // TODO: Add registration/payment link
            console.log('Register clicked');
          }}
          features={[
            'גישה לכל החיים',
            'תמיכה בוואטסאפ',
            'החזר כספי 30 יום',
          ]}
        />
      </div>

      <Footer />
    </>
  );
}
