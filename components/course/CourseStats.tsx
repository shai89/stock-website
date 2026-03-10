'use client';

import React from 'react';
import { IconType } from 'react-icons';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export interface Stat {
  icon: IconType;
  value: number;
  suffix?: string;
  label: string;
}

export interface CourseStatsProps {
  stats: Stat[];
}

export default function CourseStats({ stats }: CourseStatsProps) {
  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-6"
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="text-center p-6 bg-[var(--color-bg-elevated)] rounded-xl border border-white/10"
          variants={fadeInUp}
        >
          <stat.icon className="text-4xl text-[var(--color-primary)] mx-auto mb-3" />
          <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-1 font-[family-name:var(--font-rubik)]">
            <AnimatedCounter to={stat.value} suffix={stat.suffix || ''} />
          </div>
          <div className="text-sm text-[var(--color-text-secondary)]">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
