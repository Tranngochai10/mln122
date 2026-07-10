import React from 'react';
import { motion } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import { DollarSign, User, Factory, Landmark } from 'lucide-react';

export default function Chapter2Intro() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <ChapterLayout id="chapter-2" className="bg-slate-900/40">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text content */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2"
          >
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương II</span>
            <div className="h-px w-12 bg-gold-400/30"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Lợi Ích Kinh Tế <br />
            <span className="text-gradient-gold">Là Gì?</span>
          </motion.h2>

          {/* Sequential scroll-triggered paragraphs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6 text-slate-300 font-light leading-relaxed"
          >
            <motion.p variants={itemVariants} className="text-lg">
              Trong mọi hoạt động sản xuất xã hội, <strong className="text-white font-medium">lợi ích kinh tế</strong> chính là động lực trực tiếp thúc đẩy các chủ thể hành động. Nó phản ánh mối quan hệ giữa các chủ thể nhằm thỏa mãn nhu cầu vật chất của mình.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-lg">
              Khi các nhu cầu vật chất được đáp ứng một cách hợp lý, con người mới có động lực để lao động, doanh nghiệp mới hăng say đầu tư sản xuất, và quốc gia mới có thể phát triển phồn vinh.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg">
              Do đó, quan hệ lợi ích kinh tế thực chất là <strong className="text-gold-400 font-medium">quan hệ xã hội</strong> nảy sinh trong quá trình sản xuất, phân phối, trao đổi và tiêu dùng của cải vật chất, phản ánh sự gắn kết hữu cơ giữa bốn yếu tố cấu thành nền kinh tế.
            </motion.p>
          </motion.div>
        </div>

        {/* Right column: Interactive Connecting Graphic */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-80 h-80 flex items-center justify-center">
            {/* SVG Connecting lines */}
            <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 320 320">
              {/* Central connection lines */}
              <motion.line
                x1="160" y1="40" x2="160" y2="280"
                stroke="rgba(212, 175, 55, 0.2)" strokeWidth="2" strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.line
                x1="40" y1="160" x2="280" y2="160"
                stroke="rgba(212, 175, 55, 0.2)" strokeWidth="2" strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              {/* Outer circle line */}
              <motion.circle
                cx="160" cy="160" r="100"
                stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1.5" fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.8 }}
              />
            </svg>

            {/* Core Nodes */}
            {/* Top Node: Tiền tệ (Money) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.6 }}
              className="absolute top-4 w-14 h-14 rounded-full glass-card-gold flex items-center justify-center text-gold-400 shadow-lg shadow-gold-500/10 cursor-help group"
              title="Lợi nhuận & Tiền tệ"
            >
              <DollarSign className="w-6 h-6 animate-pulse" />
              <span className="absolute -top-7 text-xs bg-slate-900 px-2 py-0.5 border border-white/10 rounded opacity-0 group-hover:opacity-100 transition-opacity">Tiền tệ</span>
            </motion.div>

            {/* Left Node: Người lao động (Worker) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.8 }}
              className="absolute left-4 w-14 h-14 rounded-full glass-card flex items-center justify-center text-sky-400 shadow-lg shadow-sky-500/10 cursor-help group"
              title="Người lao động"
            >
              <User className="w-6 h-6" />
              <span className="absolute -left-12 top-1/2 -translate-y-1/2 text-xs bg-slate-900 px-2 py-0.5 border border-white/10 rounded opacity-0 group-hover:opacity-100 transition-opacity">Lao động</span>
            </motion.div>

            {/* Right Node: Doanh nghiệp (Factory) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 1 }}
              className="absolute right-4 w-14 h-14 rounded-full glass-card flex items-center justify-center text-teal-400 shadow-lg shadow-teal-500/10 cursor-help group"
              title="Doanh nghiệp"
            >
              <Factory className="w-6 h-6" />
              <span className="absolute -right-16 top-1/2 -translate-y-1/2 text-xs bg-slate-900 px-2 py-0.5 border border-white/10 rounded opacity-0 group-hover:opacity-100 transition-opacity">Sản xuất</span>
            </motion.div>

            {/* Bottom Node: Nhà nước (Government) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 1.2 }}
              className="absolute bottom-4 w-14 h-14 rounded-full glass-card flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/10 cursor-help group"
              title="Chính phủ / Nhà nước"
            >
              <Landmark className="w-6 h-6" />
              <span className="absolute -bottom-7 text-xs bg-slate-900 px-2 py-0.5 border border-white/10 rounded opacity-0 group-hover:opacity-100 transition-opacity">Nhà nước</span>
            </motion.div>

            {/* Center Core */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-500/20 to-sky-500/20 backdrop-blur-xl border border-gold-400/40 flex items-center justify-center text-center p-2 shadow-2xl"
            >
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-200">Lợi Ích Kinh Tế</span>
            </motion.div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
}
