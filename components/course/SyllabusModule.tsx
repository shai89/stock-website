'use client';

import React from 'react';
import { IconType } from 'react-icons';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export interface SyllabusModuleProps {
  moduleNumber: number;
  title: string;
  icon: IconType;
  lessons: number;
  duration: string;
  description?: string;
  topics?: string[];
}

export default function SyllabusModule({
  moduleNumber,
  title,
  icon: Icon,
  lessons,
  duration,
  description,
  topics,
}: SyllabusModuleProps) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 h-full flex flex-col hover:border-gray-300 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
          <Icon className="text-xl text-[var(--color-primary)]" />
        </div>
        <Badge variant="primary" className="text-xs px-2 py-1">
          מודול {moduleNumber}
        </Badge>
      </div>

      <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)] leading-tight">
        {title}
      </h3>

      {topics && topics.length > 0 ? (
        <ul className="text-[var(--color-text-secondary)] mb-4 text-sm leading-relaxed flex-1 space-y-1">
          {topics.map((topic, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-[var(--color-text-muted)] mt-1">•</span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      ) : description ? (
        <p className="text-[var(--color-text-secondary)] mb-4 text-sm leading-relaxed flex-1">
          {description}
        </p>
      ) : null}

      <div className="mt-auto pt-3 border-t-2 border-gray-100">
        <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)]">
          <span>📚 {lessons} שיעורים</span>
          <span>⏱️ {duration}</span>
        </div>
      </div>
    </div>
  );
}
