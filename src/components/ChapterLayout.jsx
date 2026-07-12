import React from 'react';
import { motion } from 'framer-motion';

export default function ChapterLayout({ id, className = '', children, delay = 0 }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      className={`min-h-screen py-24 md:py-32 px-5 sm:px-8 md:px-16 lg:px-24 flex flex-col justify-center relative overflow-hidden ${className}`}
    >
      <motion.div aria-hidden="true" className="chapter-orbit chapter-orbit-left" animate={{ y: [0, -24, 0], x: [0, 12, 0], rotate: [0, 8, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div aria-hidden="true" className="chapter-orbit chapter-orbit-right" animate={{ y: [0, 28, 0], x: [0, -14, 0], rotate: [0, -10, 0] }} transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="max-w-6xl mx-auto w-full relative z-10">
        {children}
      </div>
    </motion.section>
  );
}
