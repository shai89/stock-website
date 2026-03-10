'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Container from '@/components/ui/Container';

export default function TrackRecord() {
  const stats = [
    {
      value: 15,
      suffix: '+',
      label: 'שנות ניסיון',
      sublabel: 'Years of Market Experience',
    },
    {
      value: 10000,
      suffix: '+',
      label: 'תלמידים שהוכשרו',
      sublabel: 'Students Mentored Globally',
    },
    {
      value: 25,
      prefix: '+',
      suffix: '%',
      label: 'תשואה שנתית ממוצעת',
      sublabel: 'Average Student Portfolio Growth',
    },
    {
      value: 7,
      suffix: '+',
      label: 'אסטרטגיות מסחר מוצלחות',
      sublabel: 'Successful Trading Strategies Developed',
    },
  ];

  const testimonials = [
    {
      text: 'הקורס הזה שינה לחלוטין את הגישה שלי למסחר. הבהירות והעומק הם ללא תחרות. התיק שלי מעולם לא נראה טוב יותר!',
      author: 'יוסי כהן',
      role: 'סוחר פרטי',
    },
    {
      text: 'סוף סוף, קורס שחותך דרך הרעש. האסטרטגיות פרקטיות וקלות ליישום. ממליץ בחום למשקיעים רציניים.',
      author: 'שרה לוי',
      role: 'משקיעה',
    },
    {
      text: 'המודול על ניהול סיכונים לבדו שווה את ההשקעה. אני מרגיש הרבה יותר בטוח וממושמע במסחר שלי עכשיו.',
      author: 'דני וייס',
      role: 'אנליסט פיננסי',
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-[var(--color-bg-primary)]">
      <Container className="max-w-7xl">
        <motion.div
          className="text-center mb-12"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
            למה ללמוד ממני?
          </h2>
          <p className="text-sm md:text-base text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            הפק תועלת מהניסיון הרחב שלי, תוצאות מוכחות ומחויבות לעזור לך להצליח בשוק
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* Student Testimonials - First in RTL appears on right */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="md:order-2"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-6 font-[family-name:var(--font-rubik)]">
              מה התלמידים אומרים
            </h2>

            <div className="space-y-4">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl p-5 border-2 border-gray-200"
                  variants={fadeInUp}
                >
                  <div className="mb-3">
                    <span className="text-3xl text-[var(--color-primary)] leading-none">"</span>
                  </div>
                  <p className="text-[var(--color-text-secondary)] mb-4 leading-relaxed text-sm">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t-2 border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                      <span className="text-base">👤</span>
                    </div>
                    <div>
                      <div className="font-bold text-[var(--color-text-primary)] text-sm">
                        {testimonial.author}
                      </div>
                      <div className="text-xs text-[var(--color-text-muted)]">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Track Record Stats - Second in RTL appears on left */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="md:order-1"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-6 font-[family-name:var(--font-rubik)]">
              הרקורד שלי
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-[var(--color-accent)] rounded-xl p-5 border-2 border-[var(--color-primary)]"
                  variants={fadeInUp}
                >
                  <div className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-1 font-[family-name:var(--font-rubik)]">
                    {stat.prefix || (stat.suffix === '+' ? '+' : '')}
                    <AnimatedCounter to={stat.value} suffix={stat.suffix === '+' ? '' : stat.suffix} />
                  </div>
                  <div className="text-[var(--color-text-primary)] font-bold text-sm mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-[var(--color-text-secondary)]">
                    {stat.sublabel}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
