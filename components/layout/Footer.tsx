import React from 'react';
import Link from 'next/link';
import { FaDiscord, FaYoutube, FaTiktok } from 'react-icons/fa';
import { siteConfig } from '@/config/site';
import Container from '@/components/ui/Container';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    courses: [
      { label: 'קורס למתחילים', href: '/courses/beginner' },
      { label: 'קורס מתקדם', href: '#' },
    ],
    community: [
      { label: 'דיסקורד', href: siteConfig.links.discord },
      { label: 'מדיה', href: '/media' },
    ],
    about: [
      { label: 'אודות', href: '/about' },
      { label: 'צור קשר', href: '#contact' },
    ],
  };

  const socialLinks = [
    { icon: FaDiscord, href: siteConfig.links.discord, label: 'Discord' },
    { icon: FaYoutube, href: siteConfig.links.youtube, label: 'YouTube' },
    { icon: FaTiktok, href: siteConfig.links.tiktok, label: 'TikTok' },
  ];

  return (
    <footer className="bg-[var(--color-bg-secondary)] border-t border-gray-200 py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-2xl font-bold gradient-text mb-4 font-[family-name:var(--font-rubik)]">
              {siteConfig.name}
            </h3>
            <p className="text-[var(--color-text-secondary)] text-sm">
              למד לסחור בשוק ההון בביטחון עם קורסים מקצועיים וקהילה תומכת.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-bold text-[var(--color-text-primary)] mb-4">קורסים</h4>
            <ul className="space-y-2">
              {footerLinks.courses.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-bold text-[var(--color-text-primary)] mb-4">קהילה</h4>
            <ul className="space-y-2">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors text-sm"
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-bold text-[var(--color-text-primary)] mb-4">אודות</h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors text-2xl"
                aria-label={social.label}
              >
                <social.icon />
              </a>
            ))}
          </div>

          <p className="text-[var(--color-text-muted)] text-sm">
            © {currentYear} {siteConfig.name}. כל הזכויות שמורות.
          </p>
        </div>
      </Container>
    </footer>
  );
}
