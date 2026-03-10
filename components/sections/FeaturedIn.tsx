'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import Container from '@/components/ui/Container';

export default function FeaturedIn() {
  // Placeholder logos - replace with actual media logos
  const mediaLogos = [
    { name: 'Forbes', placeholder: '📰' },
    { name: 'Bloomberg', placeholder: '📊' },
    { name: 'Reuters', placeholder: '📈' },
    { name: 'CNBC', placeholder: '📺' },
    { name: 'WSJ', placeholder: '📋' },
  ];

  return (
    <section className="py-12 md:py-16 bg-[var(--color-bg-secondary)]">
      <Container className="max-w-7xl">
        <motion.div
          className="text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h3 className="text-xl md:text-2xl font-bold text-[var(--color-text-primary)] mb-8 font-[family-name:var(--font-rubik)]">
            הופענו ב
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {mediaLogos.map((logo, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-center w-24 h-16 bg-white rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-center p-2">
                  <div className="text-2xl mb-1">{logo.placeholder}</div>
                  <div className="text-xs font-medium text-[var(--color-text-muted)]">{logo.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
