'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { cardHover } from '@/lib/animations';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true, ...props }: CardProps) {
  return (
    <motion.div
      className={cn('card p-6', className)}
      initial="rest"
      whileHover={hover ? 'hover' : undefined}
      variants={hover ? cardHover : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
