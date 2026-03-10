'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, slideInRight, slideInLeft, staggerContainer } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export interface CourseHeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  onCtaClick?: () => void;
  imageSrc?: string;
}

export default function CourseHero({ title, subtitle, ctaText, onCtaClick, imageSrc }: CourseHeroProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-[var(--color-bg-secondary)] to-white">
      <Container className="max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text Content - Right side in RTL */}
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
              {title}
            </motion.h1>

            <motion.p
              className="text-sm md:text-base text-[var(--color-text-secondary)] mb-6 leading-relaxed"
              variants={slideInRight}
            >
              {subtitle}
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Button variant="primary" size="lg" onClick={onCtaClick} className="px-8 py-3">
                {ctaText}
              </Button>
            </motion.div>
          </motion.div>

          {/* Image - Left side in RTL */}
          <motion.div
            className="order-1 md:order-2"
            variants={slideInLeft}
            initial="initial"
            animate="animate"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt="Course Hero"
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-8xl mb-4">📊</div>
                    <p className="text-xl font-semibold">Professional Trader</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
