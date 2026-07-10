import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import { Scale, ShieldAlert, Sparkles, Building, UserCheck } from 'lucide-react';

export default function Chapter6GovRole() {
  const [balanceMode, setBalanceMode] = useState('balanced'); // 'left', 'right', 'balanced'

  // Scale arm angle based on balance mode
  const getScaleArmAngle = () => {
    if (balanceMode === 'left') return -12;
    if (balanceMode === 'right') return 12;
    return 0;
  };

  // Plates Y displacement based on balance mode
  const getLeftPlateY = () => {
    if (balanceMode === 'left') return 18;
    if (balanceMode === 'right') return -18;
    return 0;
  };

  const getRightPlateY = () => {
    if (balanceMode === 'left') return -18;
    if (balanceMode === 'right') return 18;
    return 0;
  };

  return (
    <ChapterLayout id="chapter-6" className="bg-slate-900/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text & Interaction Controls */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương VI</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Vai Trò Điều Tiết <br />
              <span className="text-gradient-gold">Của Nhà Nước</span>
            </h2>
            <p className="text-slate-300 font-light text-base md:text-lg">
              Nhà nước đóng vai trò là "trọng tài" vĩ mô, sử dụng các công cụ pháp lý và tài chính để thiết lập sự cân bằng giữa các nhóm lợi ích kinh tế.
            </p>
          </div>

          {/* Interactive controls */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Chọn định hướng chính sách của Chính phủ:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setBalanceMode('left')}
                className={`px-4 py-3 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  balanceMode === 'left'
                    ? 'border-sky-500 bg-sky-500/10 text-sky-400 shadow-lg shadow-sky-500/10'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                Ưu tiên An sinh
              </button>

              <button
                onClick={() => setBalanceMode('balanced')}
                className={`px-4 py-3 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  balanceMode === 'balanced'
                    ? 'border-gold-500 bg-gold-500/10 text-gold-400 shadow-lg shadow-gold-500/10'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                Hài hòa Lợi ích
              </button>

              <button
                onClick={() => setBalanceMode('right')}
                className={`px-4 py-3 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  balanceMode === 'right'
                    ? 'border-teal-500 bg-teal-500/10 text-teal-400 shadow-lg shadow-teal-500/10'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                Tập trung Tăng trưởng
              </button>
            </div>
          </div>

          {/* Explanatory impact box */}
          <div className="min-h-[160px] glass-card p-6 rounded-2xl border border-white/5">
            {balanceMode === 'left' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-2 text-sky-400">
                  <UserCheck className="w-5 h-5" />
                  <h4 className="font-bold text-base">Chính sách bảo vệ tuyệt đối Lao động & Xã hội</h4>
                </div>
                <p className="text-slate-300 text-sm font-light leading-relaxed">
                  Nhà nước áp dụng các quy định khắt khe về lương tối thiểu cao, phúc lợi dày đặc và thuế thu nhập doanh nghiệp ở mức cao. Điều này bảo vệ an sinh xã hội tốt nhưng dễ làm suy giảm năng lực cạnh tranh quốc gia, khiến dòng vốn FDI rút dịch chuyển sang các nước lân cận do chi phí vận hành tăng cao.
                </p>
              </motion.div>
            )}

            {balanceMode === 'right' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-2 text-teal-400">
                  <Building className="w-5 h-5" />
                  <h4 className="font-bold text-base">Chính sách tập trung tối đa ưu đãi doanh nghiệp</h4>
                </div>
                <p className="text-slate-300 text-sm font-light leading-relaxed">
                  Nhà nước cắt giảm tối đa các hàng rào pháp lý, thuế suất cực thấp, ưu đãi lớn cho doanh nghiệp nước ngoài. Tăng trưởng GDP tăng tốc mạnh mẽ, tuy nhiên hệ quả kéo theo là khoảng cách giàu nghèo gia tăng nhanh chóng, môi trường sống bị ảnh hưởng và đời sống người lao động không được bảo vệ đầy đủ.
                </p>
              </motion.div>
            )}

            {balanceMode === 'balanced' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-2 text-gold-400">
                  <Sparkles className="w-5 h-5" />
                  <h4 className="font-bold text-base">Trạng thái Hài hòa & Phát triển bền vững</h4>
                </div>
                <p className="text-slate-300 text-sm font-light leading-relaxed">
                  Nhà nước thực hiện điều tiết gián tiếp: Vừa ban hành khung pháp lý bảo vệ quyền lao động, vừa tạo môi trường kinh doanh minh bạch để doanh nghiệp an tâm đầu tư. Thu nhập người dân tăng đồng hành cùng năng suất lao động và nguồn thu ngân sách vững bền.
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Column: Visual Animated Scale */}
        <div className="lg:col-span-6 flex flex-col justify-center items-center">
          <div className="relative w-80 h-[380px] flex flex-col items-center justify-end">
            
            {/* The Government Core Tag (Fulcrum Anchor) */}
            <div className="absolute top-12 z-20 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-slate-900 border border-gold-400/40 shadow-2xl flex items-center justify-center text-gold-400">
                <Scale className="w-8 h-8" />
              </div>
              <span className="text-xs font-semibold tracking-wider text-gold-400 mt-2 bg-slate-900/90 px-3 py-1 border border-white/5 rounded-full uppercase">Nhà Nước (Trọng tài)</span>
            </div>

            {/* SVG Balance Scale Rendering */}
            <svg className="w-full h-80 overflow-visible" viewBox="0 0 300 300">
              {/* Stand */}
              <rect x="146" y="90" width="8" height="170" fill="#1e293b" rx="2" />
              <rect x="110" y="260" width="80" height="12" fill="#0f172a" rx="4" stroke="rgba(255,255,255,0.05)" />

              {/* Rotatable Scale Arm */}
              <motion.g
                animate={{ rotate: getScaleArmAngle() }}
                transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                style={{ originX: '150px', originY: '90px' }}
              >
                {/* Horizontal main beam */}
                <line x1="40" y1="90" x2="260" y2="90" stroke="#d4af37" strokeWidth="6" strokeLinecap="round" />
                {/* Center pin indicator */}
                <polygon points="150,75 147,90 153,90" fill="#d4af37" />

                {/* Left side strings */}
                <line x1="40" y1="90" x2="15" y2="170" stroke="#475569" strokeWidth="1.5" />
                <line x1="40" y1="90" x2="65" y2="170" stroke="#475569" strokeWidth="1.5" />

                {/* Right side strings */}
                <line x1="260" y1="90" x2="235" y2="170" stroke="#475569" strokeWidth="1.5" />
                <line x1="260" y1="90" x2="285" y2="170" stroke="#475569" strokeWidth="1.5" />
              </motion.g>

              {/* Plates (Displace vertically based on tilt, but keep level horizontal) */}
              {/* Left Plate: Lao Động / Xã Hội */}
              <motion.g
                animate={{ y: getLeftPlateY() }}
                transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              >
                <ellipse cx="40" cy="170" rx="35" ry="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                <rect x="15" y="170" width="50" height="2" fill="#38bdf8" />
                
                {/* Mini objects on Left Plate */}
                <circle cx="32" cy="158" r="8" fill="#0284c7" opacity="0.8" />
                <circle cx="48" cy="158" r="8" fill="#c084fc" opacity="0.8" />
              </motion.g>

              {/* Right Plate: Doanh Nghiệp */}
              <motion.g
                animate={{ y: getRightPlateY() }}
                transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              >
                <ellipse cx="260" cy="170" rx="35" ry="6" fill="#1e293b" stroke="#2dd4bf" strokeWidth="2" />
                <rect x="235" y="170" width="50" height="2" fill="#2dd4bf" />

                {/* Mini objects on Right Plate */}
                <rect x="245" y="146" width="16" height="20" fill="#0d9488" opacity="0.8" rx="1" />
                <rect x="260" y="152" width="12" height="14" fill="#0f766e" opacity="0.8" rx="1" />
              </motion.g>
            </svg>

            {/* Labels on Plates */}
            <div className="absolute bottom-16 inset-x-0 flex justify-between px-4 text-[10px] font-bold tracking-widest uppercase text-slate-400">
              <span className="text-sky-400">Lao động & Xã hội</span>
              <span className="text-teal-400">Doanh nghiệp</span>
            </div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
}
