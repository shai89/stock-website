'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import Container from '@/components/ui/Container';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}

function FAQAccordion({ question, answer }: FAQItem) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b-2 border-gray-200 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-right gap-4 hover:text-[var(--color-primary)] transition-colors"
      >
        <span className="text-base md:text-lg font-bold text-[var(--color-text-primary)] font-[family-name:var(--font-rubik)]">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <FaChevronDown className="text-[var(--color-primary)]" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[var(--color-text-secondary)] leading-relaxed text-sm md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ title = 'שאלות נפוצות', subtitle, items }: FAQProps) {
  return (
    <section className="py-16 md:py-24 bg-[var(--color-bg-primary)]">
      <Container className="max-w-4xl">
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
          className="bg-white rounded-2xl border-2 border-gray-200 p-6 md:p-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          {items.map((item, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <FAQAccordion {...item} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
