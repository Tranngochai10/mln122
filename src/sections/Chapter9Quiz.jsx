import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import ChapterLayout from '../components/ChapterLayout';

const SCENARIOS = [
  'Một doanh nghiệp may mặc cắt giảm tiền thưởng Tết do thiếu đơn hàng. Công nhân yêu cầu tăng lương và giữ nguyên mức thưởng.',
  'Samsung lựa chọn một doanh nghiệp Việt Nam làm nhà cung ứng linh kiện cho các nhà máy sản xuất điện thoại.',
  'Samsung, Intel và Amkor cùng tuyển kỹ sư bán dẫn với mức lương hấp dẫn nhằm thu hút nguồn nhân lực chất lượng cao.',
  'Nhiều lao động từ các tỉnh thành đến TP.HCM tìm việc làm, khiến sự cạnh tranh về cơ hội việc làm ngày càng lớn.',
  'Các nhân viên trong cùng phòng vừa phối hợp hoàn thành dự án để đạt KPI của công ty, vừa cạnh tranh để được xét tăng lương và bổ nhiệm trưởng nhóm.',
  'Một số doanh nghiệp cùng liên kết phát triển ngành công nghiệp phụ trợ để cung cấp linh kiện cho các tập đoàn lớn.',
  'Một số cá nhân lợi dụng chức vụ để tác động đến việc lựa chọn nhà đầu tư trong một dự án công nhằm mang lại lợi ích cho nhóm của mình.',
  'Một công ty sản xuất giảm tiền tăng ca khiến công nhân đồng loạt kiến nghị điều chỉnh.',
  'Một dự án quản lý đất đai bị thất thoát ngân sách do tồn tại lợi ích cục bộ của một số cá nhân.',
  'Doanh nghiệp muốn tăng thời gian làm thêm để kịp tiến độ đơn hàng, trong khi người lao động mong muốn được bảo đảm thời gian nghỉ ngơi và chế độ làm thêm theo quy định.',
  'Một doanh nghiệp trong nước và một doanh nghiệp nước ngoài ký kết thỏa thuận hợp tác nghiên cứu, chuyển giao công nghệ để nâng cao năng lực sản xuất và mở rộng thị trường.',
  'Một doanh nghiệp xả nước thải chưa qua xử lý ra môi trường để giảm chi phí sản xuất, gây ảnh hưởng đến sức khỏe của người dân và hệ sinh thái.',
];

export default function Chapter9Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const isFirst = currentIdx === 0;
  const isLast = currentIdx === SCENARIOS.length - 1;
  const progressPercent = ((currentIdx + 1) / SCENARIOS.length) * 100;

  const handlePrevious = () => {
    setCurrentIdx((index) => Math.max(0, index - 1));
  };

  const handleNext = () => {
    setCurrentIdx((index) => Math.min(SCENARIOS.length - 1, index + 1));
  };

  const handleReset = () => {
    setCurrentIdx(0);
  };

  return (
    <ChapterLayout id="chapter-9" className="bg-slate-950/60">
      <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương IX</span>
            <div className="h-px w-8 bg-gold-400/30" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Chuỗi <span className="text-gradient-gold">Tình Huống Thực Tiễn</span>
          </h2>
          <p className="text-slate-400 font-light text-base md:text-lg max-w-2xl mx-auto">
            Theo dõi lần lượt 12 tình huống tiêu biểu về quan hệ lợi ích kinh tế trong thực tiễn.
          </p>
        </div>

        <div className="space-y-3" aria-label={'Tiến độ: tình huống ' + (currentIdx + 1) + ' trên ' + SCENARIOS.length}>
          <div className="flex items-center justify-between text-xs font-mono font-semibold uppercase tracking-wider">
            <span className="text-slate-500">Tiến độ</span>
            <span className="text-gold-400">{currentIdx + 1} / {SCENARIOS.length}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-200"
              animate={{ width: progressPercent + '%' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
          <div className="grid grid-cols-12 gap-1.5" aria-hidden="true">
            {SCENARIOS.map((_, index) => (
              <div
                key={index}
                className={
                  'h-1 rounded-full transition-colors duration-300 ' +
                  (index <= currentIdx ? 'bg-gold-400/70' : 'bg-white/10')
                }
              />
            ))}
          </div>
        </div>

        <div className="relative min-h-[360px] md:min-h-[390px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={currentIdx}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl border border-white/5 p-6 sm:p-8 md:p-10 min-h-[360px] md:min-h-[390px] flex flex-col overflow-hidden"
            >
              <div
                className="absolute -right-2 -top-12 text-[10rem] md:text-[13rem] leading-none font-black text-white/[0.025] select-none"
                aria-hidden="true"
              >
                {String(currentIdx + 1).padStart(2, '0')}
              </div>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-400/10 border border-gold-400/20 text-gold-300">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">Tình huống</span>
                </div>
                <span className="text-xs text-slate-500 font-mono">
                  {String(currentIdx + 1).padStart(2, '0')} / {SCENARIOS.length}
                </span>
              </div>

              <div className="relative z-10 flex-1 flex items-center py-8 md:py-10">
                <div className="space-y-4">
                  <p className="text-sm font-mono font-semibold uppercase tracking-[0.2em] text-gold-500">
                    Tình huống {currentIdx + 1}
                  </p>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-relaxed">
                    {SCENARIOS[currentIdx]}
                  </h3>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 pt-5 border-t border-white/8">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={isFirst}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Tình huống trước</span>
                  <span className="sm:hidden">Trước</span>
                </button>

                {isLast ? (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gold-400 text-slate-950 text-sm font-bold hover:bg-gold-300 shadow-[0_10px_30px_rgba(233,185,73,.18)]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Xem lại từ đầu
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gold-400 text-slate-950 text-sm font-bold hover:bg-gold-300 shadow-[0_10px_30px_rgba(233,185,73,.18)]"
                  >
                    <span className="hidden sm:inline">Tình huống tiếp theo</span>
                    <span className="sm:hidden">Tiếp theo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </ChapterLayout>
  );
}
