'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';
import { FaCheckCircle } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';

export interface OutcomeItem {
  icon?: IconType;
  title: string;
  description: string;
}

export interface CourseOutcomesProps {
  title?: string;
  subtitle?: string;
  outcomes: OutcomeItem[];
}

export default function CourseOutcomes({
  title = 'מה תשיג בסיום הקורס?',
  subtitle,
  outcomes,
}: CourseOutcomesProps) {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-accent)]">
      <Container className="max-w-7xl">
        <motion.div
          className="text-center mb-12"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Grid cols={3} gap={6}>
            {outcomes.map((outcome, index) => {
              const Icon = outcome.icon || FaCheckCircle;
              return (
                <motion.div key={index} variants={fadeInUp}>
                  <div className="bg-white rounded-xl p-6 h-full border-2 border-gray-200 hover:border-[var(--color-primary)] transition-all">
                    <div className="w-12 h-12 bg-[var(--color-primary)] rounded-lg flex items-center justify-center mb-4">
                      <Icon className="text-xl text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2 font-[family-name:var(--font-rubik)]">
                      {outcome.title}
                    </h3>
                    <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                      {outcome.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </Grid>
        </motion.div>
      </Container>
    </section>
  );
}
