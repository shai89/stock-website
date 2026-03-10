'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function EmailCapture() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with email service (ConvertKit, Mailchimp, etc.)
    console.log('Email submitted:', email);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <section className="py-16 md:py-20 bg-[var(--color-bg-primary)]">
      <Container className="max-w-7xl">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-3 font-[family-name:var(--font-rubik)]"
            variants={fadeInUp}
          >
            מוכן לשנות את המסחר שלך?
          </motion.h2>

          <motion.p
            className="text-sm md:text-base text-[var(--color-text-secondary)] mb-8"
            variants={fadeInUp}
          >
            הירשם לקורס עכשיו והתחל את המסע שלך למצוינות בשוק
          </motion.p>

          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              className="max-w-lg mx-auto"
              variants={fadeInUp}
            >
              <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
                <div className="mb-4">
                  <label
                    htmlFor="email"
                    className="block text-right text-sm font-medium text-[var(--color-text-primary)] mb-2"
                  >
                    כתובת אימייל
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-0 focus:border-[var(--color-primary)] text-left text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full mb-3"
                >
                  הורד חינם
                </Button>

                <p className="text-xs text-center text-[var(--color-text-muted)] leading-relaxed">
                  בלחיצה על "הורד חינם" אתה מסכים לתנאי השירות והפרטיות
                </p>
              </div>
            </motion.form>
          ) : (
            <motion.div
              className="max-w-md mx-auto bg-green-50 rounded-2xl p-8 border border-green-200"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">
                תודה שנרשמת!
              </h3>
              <p className="text-green-700">
                נשלח לך קישור להורדה למייל בקרוב
              </p>
            </motion.div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
