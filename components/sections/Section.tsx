'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import Container from '@/components/ui/Container';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  id?: string;
}

export default function Section({ children, className = '', title, subtitle, id }: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <Container className="max-w-7xl">
        {(title || subtitle) && (
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-base md:text-lg text-[var(--color-text-secondary)] max-w-3xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </Container>
    </section>
  );
}
