import { Heebo, Rubik } from 'next/font/google';

// Heebo for body text
export const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-heebo',
  display: 'swap',
});

// Rubik for headings
export const rubik = Rubik({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-rubik',
  display: 'swap',
});
