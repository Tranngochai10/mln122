import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import { Check, X, Award, RotateCcw, AlertCircle, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const QUESTIONS = [
  {
    question: 'Bản chất sâu xa của quan hệ lợi ích kinh tế là gì?',
    options: [
      { text: 'Quan hệ kỹ thuật - công nghệ đơn thuần.', isCorrect: false },
      { text: 'Quan hệ xã hội nảy sinh giữa các chủ thể trong quá trình phân phối và thụ hưởng của cải vật chất.', isCorrect: true },
      { text: 'Quan hệ hành chính pháp lý áp đặt từ trên xuống.', isCorrect: false },
      { text: 'Quan hệ tự nhiên giữa con người với các nguồn lực thiên nhiên.', isCorrect: false }
    ],
    explanation: 'Giải thích: Quan hệ lợi ích kinh tế thực chất là quan hệ giữa người với người nảy sinh trong quá trình sản xuất, trao đổi, tiêu dùng để thỏa mãn nhu cầu vật chất.'
  },
  {
    question: 'Ai là chủ thể đóng vai trò tạo ra của cải vật chất trực tiếp trong nền kinh tế?',
    options: [
      { text: 'Doanh nghiệp (Người sử dụng lao động).', isCorrect: false },
      { text: 'Người lao động.', isCorrect: true },
      { text: 'Nhà nước.', isCorrect: false },
      { text: 'Xã hội nói chung.', isCorrect: false }
    ],
    explanation: 'Giải thích: Người lao động là chủ thể cung cấp sức lao động, kết hợp với tư liệu sản xuất để trực tiếp chế tạo ra các sản phẩm và dịch vụ xã hội.'
  },
  {
    question: 'Mâu thuẫn lợi ích trực tiếp nhất giữa Doanh nghiệp và Người lao động nằm ở đâu?',
    options: [
      { text: 'Bảo hộ lao động và an toàn nhà máy.', isCorrect: false },
      { text: 'Phân chia giá trị thặng dư (Tiền lương đối nghịch với Chi phí sản xuất).', isCorrect: true },
      { text: 'Vấn đề bảo vệ môi trường xung quanh khu công nghiệp.', isCorrect: false },
      { text: 'Mã số thuế doanh nghiệp.', isCorrect: false }
    ],
    explanation: 'Giải thích: Người lao động luôn muốn tiền lương và phúc lợi cao nhất; ngược lại doanh nghiệp muốn tối thiểu hóa chi phí nhân công để nâng cao lợi nhuận thu về.'
  },
  {
    question: 'Công cụ quan trọng nhất để Nhà nước điều tiết, giải quyết các xung đột lợi ích kinh tế là gì?',
    options: [
      { text: 'Quốc hữu hóa toàn bộ các công ty tư nhân.', isCorrect: false },
      { text: 'Hệ thống pháp luật, chính sách thuế và các chương trình an sinh xã hội.', isCorrect: true },
      { text: 'Áp đặt mệnh lệnh hành chính ép doanh nghiệp dừng sản xuất.', isCorrect: false },
      { text: 'Cắt giảm tối đa ngân sách công dành cho người nghèo.', isCorrect: false }
    ],
    explanation: 'Giải thích: Thông qua luật pháp (Luật Lao động, Luật Thuế) và các chính sách phân phối lại (trợ cấp, an sinh), Nhà nước cân bằng cán cân quyền lực giữa các nhóm.'
  },
  {
    question: 'Phương châm giải quyết quan hệ lợi ích kinh tế bền vững nhất của Việt Nam hiện nay là gì?',
    options: [
      { text: 'Ưu tiên tăng trưởng kinh tế bằng mọi giá, chấp nhận ô nhiễm.', isCorrect: false },
      { text: 'Triệt tiêu hoàn toàn lợi ích của tầng lớp doanh nhân đầu tư.', isCorrect: false },
      { text: 'Kết hợp hài hòa giữa tăng trưởng kinh tế với thực hiện tiến bộ và công bằng xã hội.', isCorrect: true },
      { text: 'Nhượng bộ toàn bộ yêu sách tăng lương phi thực tế từ lao động.', isCorrect: false }
    ],
    explanation: 'Giải thích: Việt Nam định hướng xây dựng nền kinh tế thị trường định hướng xã hội chủ nghĩa, nơi sự phát triển kinh tế đồng hành cùng tiến bộ, công bằng và an sinh xã hội.'
  }
];

export default function Chapter9Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [answersState, setAnswersState] = useState([]); // Array tracking correct/wrong results
  const [isFinished, setIsFinished] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleSelectOption = (opt) => {
    if (selectedOpt !== null) return; // Answered already
    setSelectedOpt(opt);
    setShowResult(true);

    const correct = opt.isCorrect;
    setAnswersState([...answersState, correct]);

    if (!correct) {
      // Shake animation trigger
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }

    // Check if it's the last question to trigger finished
    if (currentIdx === QUESTIONS.length - 1) {
      setTimeout(() => {
        setIsFinished(true);
        // Confetti!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }, 2000);
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setShowResult(false);
    setCurrentIdx(currentIdx + 1);
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setShowResult(false);
    setAnswersState([]);
    setIsFinished(false);
  };

  const correctCount = answersState.filter(Boolean).length;
  const progressPercent = ((currentIdx + (selectedOpt !== null ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <ChapterLayout id="chapter-9" className="bg-slate-950/60">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương IX</span>
            <div className="h-px w-8 bg-gold-400/30"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Trắc Nghiệm <span className="text-gradient-gold">Tương Tác</span>
          </h2>
          <p className="text-slate-400 font-light text-base max-w-xl mx-auto">
            Kiểm tra mức độ thấu hiểu của bạn về cán cân lợi ích kinh tế Việt Nam qua 5 câu hỏi nhanh.
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-gold-500 to-gold-300"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Card Arena */}
        <div className="relative min-h-[420px]">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`glass-card p-6 md:p-8 rounded-2xl border border-white/5 space-y-6 ${
                  isShaking ? 'animate-shake' : ''
                }`}
                style={isShaking ? { animation: 'shake 0.5s ease-in-out' } : {}}
              >
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono uppercase font-semibold">
                  <span>Câu hỏi {currentIdx + 1} / {QUESTIONS.length}</span>
                  <span className="text-gold-400">Điểm hiện tại: {correctCount} / {currentIdx}</span>
                </div>

                <h3 className="text-xl font-bold text-white leading-relaxed">
                  {QUESTIONS[currentIdx].question}
                </h3>

                {/* Option list */}
                <div className="space-y-3">
                  {QUESTIONS[currentIdx].options.map((opt, i) => {
                    const isSelected = selectedOpt === opt;
                    const showCorrect = showResult && opt.isCorrect;
                    const showWrong = showResult && isSelected && !opt.isCorrect;

                    let btnStyles = 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/50 text-slate-800';
                    if (showCorrect) btnStyles = 'border-emerald-500 bg-emerald-50/70 text-emerald-700 font-medium';
                    if (showWrong) btnStyles = 'border-rose-500 bg-rose-50/70 text-rose-700 font-medium';

                    return (
                      <button
                        key={i}
                        disabled={selectedOpt !== null}
                        onClick={() => handleSelectOption(opt)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-sm font-light leading-relaxed transition-all cursor-pointer ${btnStyles}`}
                      >
                        <span>{opt.text}</span>
                        {showCorrect && (
                          <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                        {showWrong && (
                          <div className="p-1 rounded-full bg-rose-500/20 text-rose-400">
                            <X className="w-4 h-4" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanations & Next Button */}
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 pt-4 border-t border-white/5"
                  >
                    <div className="flex gap-2 text-xs text-gold-300 bg-gold-400/5 p-3 rounded-lg border border-gold-400/10 items-start">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <p>{QUESTIONS[currentIdx].explanation}</p>
                    </div>

                    {currentIdx < QUESTIONS.length - 1 && (
                      <div className="flex justify-end">
                        <button
                          onClick={handleNext}
                          className="flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold text-xs tracking-wider uppercase cursor-pointer"
                        >
                          Câu tiếp theo
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            ) : (
              // Quiz Completed Card
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card-gold p-8 rounded-3xl border border-gold-400/20 text-center py-16 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center mx-auto text-gold-400 animate-bounce">
                  <Award className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white">Chúc Mừng Bạn Đã Hoàn Thành!</h3>
                  <p className="text-slate-400 text-sm font-light">Bạn đã xuất sắc đi hết hành trình khảo sát kiến thức.</p>
                </div>

                <div className="text-5xl font-extrabold text-gradient-gold">
                  {correctCount} / {QUESTIONS.length}
                </div>
                <div className="text-sm text-slate-300 font-light max-w-sm mx-auto">
                  {correctCount === QUESTIONS.length
                    ? 'Xuất sắc! Bạn hoàn toàn thấu hiểu mối quan hệ lợi ích kinh tế tại Việt Nam.'
                    : 'Tuyệt vời! Bạn đã có nhận thức rất tốt về cơ chế vận hành kinh tế nước nhà.'}
                </div>

                <div>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Làm lại trắc nghiệm
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* CSS Keyframes for quiz shake */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
      `}</style>
    </ChapterLayout>
  );
}
