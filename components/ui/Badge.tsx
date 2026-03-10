import React, { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'success';
  className?: string;
}

export default function Badge({ children, variant = 'primary', className, ...props }: BadgeProps) {
  const variants = {
    primary: 'bg-[var(--color-primary)] text-white',
    accent: 'bg-[var(--color-accent)] text-white',
    success: 'bg-[var(--color-success)] text-white',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-sm font-bold',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
