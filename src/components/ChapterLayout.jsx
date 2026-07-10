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
      className={`min-h-screen py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center relative overflow-hidden ${className}`}
    >
      <div className="max-w-6xl mx-auto w-full">
        {children}
      </div>
    </motion.section>
  );
}
