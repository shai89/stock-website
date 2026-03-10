'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export interface CourseCTAProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  features?: string[];
}

export default function CourseCTA({
  title = 'מוכן להתחיל?',
  subtitle = 'הצטרף לאלפי תלמידים שכבר שינו את דרך המסחר שלהם',
  buttonText = 'הרשמה לקורס',
  onButtonClick,
  features = [
    'גישה מיידית לכל החומרים',
    'תמיכה בוואטסאפ 24/7',
    'אחריות 30 יום להחזר כספי',
  ],
}: CourseCTAProps) {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)]">
      <Container className="max-w-4xl">
        <motion.div
          className="text-center"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-rubik)]"
            variants={fadeInUp}
          >
            {title}
          </motion.h2>

          <motion.p
            className="text-lg text-white/90 mb-8 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            {subtitle}
          </motion.p>

          {features.length > 0 && (
            <motion.div
              className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8"
              variants={fadeInUp}
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-white/90">
                  <FaCheckCircle className="text-[var(--color-accent)]" />
                  <span className="text-sm md:text-base">{feature}</span>
                </div>
              ))}
            </motion.div>
          )}

          <motion.div variants={fadeInUp}>
            <Button
              variant="secondary"
              size="lg"
              onClick={onButtonClick}
              className="bg-white text-[var(--color-primary)] hover:bg-gray-100 border-0 px-10 py-4 text-lg"
            >
              {buttonText}
              <FaArrowLeft className="mr-3" />
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
