import React from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, Landmark, BookOpen, Users, Code2, BadgeCheck } from 'lucide-react';

export default function Chapter10Outro() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="chapter-10"
      className="min-h-screen flex flex-col justify-between items-center relative px-6 py-24 overflow-hidden bg-gradient-to-t from-slate-900 via-slate-950 to-slate-950"
    >
      {/* Light gradient highlight to symbolize brightening */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-[120px] pointer-events-none -z-10" />

      <div className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl space-y-16 z-10">
        
        {/* Large Quote */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-gold-400 text-6xl md:text-7xl font-serif leading-none opacity-40 select-none"
          >
            “
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-2xl md:text-4xl font-serif italic font-light tracking-wide text-slate-100 max-w-3xl leading-relaxed"
          >
            Kinh tế không chỉ là lợi nhuận. <br />
            Đó là <span className="text-gradient-gold font-normal">nghệ thuật cân bằng lợi ích</span> giữa con người với con người.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-px w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-6"
          />
        </div>

        {/* Presentation Credits Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="glass-card-gold p-8 rounded-3xl border border-gold-400/20 max-w-2xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
        >
          {/* Col 1 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gold-400 font-semibold text-xs uppercase tracking-wider">
              <Landmark className="w-4 h-4" />
              <span>Đơn vị</span>
            </div>
            <p className="text-slate-300 text-sm font-light">
              Khoa Lý luận chính trị <br />
              Trường Đại học Kinh tế
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gold-400 font-semibold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Học phần</span>
            </div>
            <p className="text-slate-300 text-sm font-light">
              Kinh tế chính trị Mác - Lênin <br />
              Mã lớp: MLN122
            </p>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gold-400 font-semibold text-xs uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>Nhóm thuyết trình</span>
            </div>
            <div className="text-slate-300 text-sm font-light leading-relaxed">
              Nguyễn Văn A • Trần Thị B <br />
              Lê Hoàng C • Phạm Minh D
            </div>
          </div>
        </motion.div>

        {/* AI Transparency Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="glass-card p-6 rounded-2xl border border-white/5 max-w-2xl w-full text-center space-y-4"
        >
          <h4 className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
            ✨ Tính Minh Bạch Công Nghệ (AI Collaboration)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-light text-slate-300 text-left">
            <div className="p-3 rounded-xl bg-white/3 border border-white/5 space-y-1">
              <span className="font-semibold text-sky-400">Claude & ChatGPT</span>
              <p className="text-slate-400">Nghiên cứu học thuật, biên soạn cấu trúc và định hình nội dung lý luận.</p>
            </div>
            <div className="p-3 rounded-xl bg-white/3 border border-white/5 space-y-1">
              <span className="font-semibold text-gold-400">Antigravity AI</span>
              <p className="text-slate-400">Lập trình giao diện, thiết kế chuyển động và tối ưu hóa trải nghiệm tương tác.</p>
            </div>
            <div className="p-3 rounded-xl bg-white/3 border border-white/5 space-y-1">
              <span className="font-semibold text-teal-400 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" /> Codex UI Agent
              </span>
              <p className="text-slate-400">Rà soát mã nguồn, tinh chỉnh hệ thống giao diện, responsive và khắc phục lỗi hiển thị.</p>
            </div>
            <div className="p-3 rounded-xl bg-white/3 border border-white/5 space-y-1">
              <span className="font-semibold text-purple-400 flex items-center gap-1.5">
                <BadgeCheck className="w-3.5 h-3.5" /> Quality Assurance Agent
              </span>
              <p className="text-slate-400">Kiểm tra tính nhất quán, khả năng truy cập, chất lượng build và trải nghiệm trên nhiều kích thước màn hình.</p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 italic">Trang web được phát triển với sự hỗ trợ của Trí tuệ Nhân tạo thế hệ mới.</p>
        </motion.div>

        {/* Action Button */}
        <div>
          <motion.button
            onClick={handleScrollTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:border-gold-400/50 bg-white/5 hover:bg-white/10 text-xs font-semibold tracking-wider uppercase text-slate-300 transition-colors cursor-pointer"
          >
            Quay lại từ đầu
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        </div>
      </div>

      <div className="text-slate-600 text-[10px] tracking-widest uppercase">
        © 2026 • Thiết kế tương tác bởi Nhóm 3
      </div>
    </section>
  );
}
