import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Chapter1Hero() {
  const handleStart = () => {
    const nextChapter = document.getElementById('chapter-2');
    if (nextChapter) {
      nextChapter.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="chapter-1"
      className="min-h-screen flex flex-col justify-between items-center relative bg-slate-950/80 px-6 py-20 overflow-hidden"
    >
      {/* Animated City Backdrop */}
      <div className="absolute inset-0 z-0 flex items-end justify-center pointer-events-none opacity-20 md:opacity-30">
        <svg
          className="w-full max-w-6xl h-auto"
          viewBox="0 0 1200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Grid */}
          <defs>
            <linearGradient id="cityGlow" x1="600" y1="400" x2="600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          <rect width="1200" height="400" fill="url(#cityGlow)" />
          
          {/* Animated Buildings */}
          <motion.path
            d="M0 400 L0 320 L40 320 L40 350 L80 350 L80 280 L120 280 L120 400 Z"
            fill="#1e293b"
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
          />
          <motion.path
            d="M120 400 L120 250 L180 250 L180 300 L220 300 L220 200 L280 200 L280 400 Z"
            fill="#0f172a"
            initial={{ y: 250, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.7, ease: 'easeOut' }}
          />
          <motion.path
            d="M280 400 L280 150 L340 150 L340 180 L400 180 L400 400 Z"
            fill="#1e293b"
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.5, delay: 0.9, ease: 'easeOut' }}
          />
          {/* Landmark Tower */}
          <motion.path
            d="M500 400 L560 400 L560 100 L570 100 L570 80 L580 80 L585 30 L590 80 L600 80 L600 100 L610 100 L610 400 Z"
            fill="#334155"
            stroke="#d4af37"
            strokeWidth="1.5"
            initial={{ y: 350, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 3, delay: 0.3, ease: 'easeOut' }}
          />
          <motion.path
            d="M700 400 L700 220 L750 220 L750 180 L820 180 L820 400 Z"
            fill="#1e293b"
            initial={{ y: 220, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.4, delay: 0.8, ease: 'easeOut' }}
          />
          <motion.path
            d="M820 400 L820 260 L880 260 L880 310 L940 310 L940 400 Z"
            fill="#0f172a"
            initial={{ y: 260, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.1, delay: 1, ease: 'easeOut' }}
          />
          <motion.path
            d="M940 400 L940 330 L1020 330 L1020 300 L1100 300 L1100 400 Z"
            fill="#1e293b"
            initial={{ y: 180, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.6, delay: 1.1, ease: 'easeOut' }}
          />
          <motion.path
            d="M1100 400 L1100 350 L1200 350 L1200 400 Z"
            fill="#0f172a"
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.8, delay: 1.2, ease: 'easeOut' }}
          />
        </svg>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center text-center z-10 max-w-4xl">
        {/* Intro Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="px-4 py-1.5 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-300 text-sm font-semibold tracking-wider uppercase mb-8"
        >
          Kinh tế học chính trị Mác - Lênin
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
        >
          Các Quan Hệ Lợi Ích <br />
          <span className="text-gradient-gold">Kinh Tế Ở Việt Nam</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="text-lg md:text-xl text-slate-300 font-light max-w-2xl leading-relaxed mb-12"
        >
          Một hành trình khám phá sự cân bằng giữa các chủ thể trong nền kinh tế,
          từ lý luận khoa học đến thực tiễn sinh động của Việt Nam.
        </motion.p>

        {/* Start button */}
        <motion.button
          onClick={handleStart}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(212, 175, 55, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          className="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-slate-950 font-bold tracking-wide transition-all shadow-lg hover:brightness-110 cursor-pointer"
        >
          Bắt đầu hành trình
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </motion.button>
      </div>

      <div className="z-10 text-slate-500 text-xs tracking-wider">
        Trường Đại học Kinh tế • Chuyên đề Nghiên cứu 2026
      </div>
    </section>
  );
}
