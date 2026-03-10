'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaDiscord } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/config/site';

export default function CommunityStats() {
  const stats = [
    {
      value: 5000,
      suffix: '+',
      label: 'חברי קהילה פעילים',
      sublabel: 'Active Members',
    },
    {
      value: 500,
      suffix: '+',
      label: 'דיונים יומיים',
      sublabel: 'Daily Discussions',
    },
    {
      value: 0,
      textValue: 'Weekly',
      label: 'שיחות Q&A חיות',
      sublabel: 'Live Q&A Sessions',
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-accent)]">
      <Container className="max-w-7xl">
        <motion.div
          className="text-center mb-12"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[var(--color-primary)] rounded-2xl mb-5">
            <FaDiscord className="text-2xl text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
            הצטרף לקהילת המסחר המשגשגת שלנו
          </h2>
          <p className="text-sm md:text-base text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            התחבר לסוחרים בעלי חשיבה דומה, שתף תובנות וקבל תמיכה מתמשכת למצוינות בשוק
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 text-center border-2 border-gray-200"
              variants={fadeInUp}
            >
              <div className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-2 font-[family-name:var(--font-rubik)]">
                {'textValue' in stat && stat.textValue ? (
                  stat.textValue
                ) : (
                  <>
                    {stat.suffix === '+' && '+'}
                    <AnimatedCounter to={stat.value} suffix={stat.suffix === '+' ? '' : (stat.suffix || '')} />
                  </>
                )}
              </div>
              <div className="text-[var(--color-text-primary)] font-bold text-sm mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-[var(--color-text-secondary)]">
                {stat.sublabel}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => window.open(siteConfig.links.discord, '_blank')}
            className="gap-3"
          >
            <FaDiscord className="text-2xl" />
            <span>הצטרף לדיסקורד</span>
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
