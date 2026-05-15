'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  title?: string;
  subtitle?: string;
}

export default function Section({ children, id, className = '', title, subtitle }: SectionProps) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Styled like shelf labels */}
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            {/* Shelf Label Style Header */}
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[3px] w-12 bg-[#2E7D32] rounded-full" />
              <span className="px-4 py-1 bg-[#2E7D32]/10 text-[#2E7D32] text-sm font-semibold rounded-full uppercase tracking-wider">
                Premium Selection
              </span>
              <span className="h-[3px] w-12 bg-[#2E7D32] rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-3">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}