'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaDiscord } from 'react-icons/fa';
import { siteConfig } from '@/config/site';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'דף הבית', href: '/' },
    { label: 'קורסים', href: '/courses/beginner' },
    { label: 'ריבית דריבית', href: '/tools/compound-calculator' },
    { label: 'מחשבוני מניות', href: '/tools/stock-calculators' },
    { label: 'סבב סקטוריאלי', href: '/tools/sector-rotation' },
    { label: 'מחשבון עסק', href: '/tools/business-calculator' },
    { label: 'מחשבון עסק מורחב', href: '/tools/extended-business-calculator' },
    { label: 'קהילה', href: '/community' },
    { label: 'מדיה', href: '/media' },
    { label: 'אודות', href: '/about' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <Container>
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold gradient-text font-[family-name:var(--font-rubik)]">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors duration-300 font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(siteConfig.links.discord, '_blank')}
              className="gap-2 text-sm"
            >
              <FaDiscord className="text-lg" />
              <span>הצטרף לדיסקורד</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[var(--color-text-primary)] text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="תפריט"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <ul className="py-6 space-y-4">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-4">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      window.open(siteConfig.links.discord, '_blank');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full gap-2"
                  >
                    <FaDiscord className="text-xl" />
                    <span>הצטרף לדיסקורד</span>
                  </Button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
