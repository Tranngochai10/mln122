import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import { HardHat, Factory, Landmark, Users2, ArrowRightLeft } from 'lucide-react';

const NODES = [
  { id: 'worker', name: 'Người lao động', x: 60, y: 160, icon: HardHat, color: '#38bdf8' },
  { id: 'business', name: 'Doanh nghiệp', x: 300, y: 160, icon: Factory, color: '#2dd4bf' },
  { id: 'government', name: 'Nhà nước', x: 180, y: 50, icon: Landmark, color: '#fbbf24' },
  { id: 'society', name: 'Xã hội', x: 180, y: 270, icon: Users2, color: '#c084fc' }
];

const CONNECTIONS = [
  {
    id: 'worker-business',
    source: 'worker',
    target: 'business',
    title: 'Người lao động ↔ Doanh nghiệp',
    conflict: 'Mức lương và chi phí: Người lao động muốn tiền lương và phúc lợi cao nhất; Doanh nghiệp muốn hạ chi phí nhân công tối đa để tăng sức cạnh tranh.',
    common: 'Doanh nghiệp phát triển: Cả hai đều có lợi ích chung là sự tăng trưởng bền vững của công ty để đảm bảo việc làm và tiền lương lâu dài.',
    detail: 'Khi doanh nghiệp làm ăn khấm khá, nguồn tài chính dồi dào, người lao động sẽ có thu nhập cao hơn. Ngược lại, lao động cống hiến tốt giúp nâng doanh số doanh nghiệp.'
  },
  {
    id: 'worker-government',
    source: 'worker',
    target: 'government',
    title: 'Người lao động ↔ Nhà nước',
    conflict: 'Thuế và chính sách bảo trợ: Thuế thu nhập cá nhân đối với người thu nhập cao; Sự bảo trợ thất nghiệp và các quy định lao động hành chính phức tạp.',
    common: 'Ổn định thị trường việc làm: Nhà nước kiến tạo việc làm mới, đào tạo nghề nâng cao năng suất; người lao động đóng thuế góp phần xây dựng cơ sở hạ tầng chung.',
    detail: 'Nhà nước ban hành Luật Lao động bảo vệ quyền lợi hợp pháp của người đi làm, ngăn ngừa phân biệt đối xử và cưỡng bức lao động.'
  },
  {
    id: 'worker-society',
    source: 'worker',
    target: 'society',
    title: 'Người lao động ↔ Xã hội',
    conflict: 'Cung cầu lao động & Đào tạo: Sự chênh lệch kỹ năng lao động xã hội cần và khả năng thực tế của người lao động dẫn đến thất nghiệp cấu trúc.',
    common: 'Duy trì đời sống văn minh: Người lao động trực tiếp sản xuất tạo giá trị tinh thần/vật chất cho xã hội; Xã hội cung cấp các tiện ích văn hóa, giáo dục và y tế cho lao động.',
    detail: 'Chất lượng cuộc sống của gia đình người lao động cấu thành nên sức khỏe tinh thần chung của toàn cộng đồng dân cư.'
  },
  {
    id: 'business-government',
    source: 'business',
    target: 'government',
    title: 'Doanh nghiệp ↔ Nhà nước',
    conflict: 'Thuế suất & Pháp lý: Doanh nghiệp muốn giảm tối đa thuế thu nhập doanh nghiệp và các thủ tục cấp phép; Nhà nước muốn quản lý nguồn thu và bảo vệ an toàn quốc gia.',
    common: 'Môi trường kinh doanh ổn định: Nhà nước bảo hộ pháp lý, xây dựng cơ sở hạ tầng; Doanh nghiệp nộp ngân sách thúc đẩy đầu tư công của quốc gia.',
    detail: 'Đây là quan hệ đối tác công - tư thiết yếu để kiến thiết nền kinh tế thị trường định hướng xã hội chủ nghĩa tại Việt Nam.'
  },
  {
    id: 'business-society',
    source: 'business',
    target: 'society',
    title: 'Doanh nghiệp ↔ Xã hội',
    conflict: 'Ô nhiễm & Lợi nhuận: Vấn nạn xả thải chưa qua xử lý của doanh nghiệp (như vụ Formosa hay Vedan) để cắt giảm chi phí gây ảnh hưởng nghiêm trọng đến đời sống người dân.',
    common: 'Cung ứng dịch vụ/sản phẩm: Doanh nghiệp mang lại hàng hóa, giải quyết việc làm; Xã hội là thị trường tiêu thụ trực tiếp nuôi sống doanh nghiệp.',
    detail: 'Khái niệm Trách nhiệm xã hội của doanh nghiệp (CSR) ngày càng quan trọng, quyết định danh tiếng và giá trị thương hiệu của doanh nghiệp.'
  },
  {
    id: 'government-society',
    source: 'government',
    target: 'society',
    title: 'Nhà nước ↔ Xã hội',
    conflict: 'Phân bổ tài nguyên quốc gia: Việc phân bổ các gói cứu trợ xã hội, các sắc thuế tiêu dùng trực tiếp (như VAT) ảnh hưởng trực tiếp tới túi tiền người dân.',
    common: 'Phát triển hài hòa: Nhà nước cung cấp dịch vụ công ích phi lợi nhuận (y tế, giáo dục phổ thông, quốc phòng); Xã hội duy trì sự đồng thuận chính trị.',
    detail: 'Mục tiêu tối thượng là xây dựng xã hội Dân giàu, nước mạnh, dân chủ, công bằng, văn minh.'
  }
];

export default function Chapter4Network() {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedConnection, setSelectedConnection] = useState(null);

  // Check if connection should glow based on hovered node
  const isConnectionGlow = (conn) => {
    if (!hoveredNode) return false;
    return conn.source === hoveredNode || conn.target === hoveredNode;
  };

  // Check if connection should be dimmed
  const isConnectionDimmed = (conn) => {
    if (!hoveredNode) return false;
    return conn.source !== hoveredNode && conn.target !== hoveredNode;
  };

  return (
    <ChapterLayout id="chapter-4" className="bg-slate-900/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Interactive Diagram */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="text-center mb-8">
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương IV</span>
            <h2 className="text-3xl font-bold mt-2">Mạng Lưới Liên Kết Lợi Ích</h2>
            <p className="text-slate-400 text-xs mt-1">Di chuột qua từng nút để xem kết nối, click vào đường nối hoặc nút liên kết để đọc chi tiết</p>
          </div>

          <div className="relative w-[360px] h-[340px] glass-card rounded-3xl p-4 border border-white/5 flex items-center justify-center">
            {/* SVG Lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 320">
              <defs>
                <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              {/* Draw connections */}
              {CONNECTIONS.map((conn) => {
                const srcNode = NODES.find(n => n.id === conn.source);
                const tgtNode = NODES.find(n => n.id === conn.target);
                if (!srcNode || !tgtNode) return null;

                const glowing = isConnectionGlow(conn);
                const dimmed = isConnectionDimmed(conn);

                return (
                  <g key={conn.id} className="cursor-pointer" onClick={() => setSelectedConnection(conn)}>
                    {/* Invisible fat line for easier clicking */}
                    <line
                      x1={srcNode.x} y1={srcNode.y}
                      x2={tgtNode.x} y2={tgtNode.y}
                      stroke="transparent"
                      strokeWidth="12"
                    />
                    {/* Animated moving connection line */}
                    <motion.line
                      x1={srcNode.x} y1={srcNode.y}
                      x2={tgtNode.x} y2={tgtNode.y}
                      stroke={glowing ? 'url(#glowGrad)' : 'rgba(255,255,255,0.1)'}
                      strokeWidth={glowing ? '3.5' : '1.5'}
                      strokeDasharray={glowing ? 'none' : '4, 4'}
                      animate={glowing ? { strokeDashoffset: [0, -10] } : {}}
                      transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
                      className="transition-all duration-300"
                      style={{ opacity: dimmed ? 0.25 : 1 }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Draw nodes */}
            {NODES.map((node) => {
              const Icon = node.icon;
              const isDimmed = hoveredNode && hoveredNode !== node.id;
              const isMain = hoveredNode === node.id;

              return (
                <motion.div
                  key={node.id}
                  style={{
                    position: 'absolute',
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-all duration-300 ${
                    isMain ? 'scale-110 ring-2 ring-gold-400 bg-slate-800' : 'glass-card bg-slate-950/80'
                  }`}
                  style={{
                    opacity: isDimmed ? 0.4 : 1,
                    boxShadow: isMain ? `0 0 20px ${node.color}40` : 'none',
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: node.color }} />
                </motion.div>
              );
            })}
          </div>

          {/* Quick connection selector buttons */}
          <div className="flex flex-wrap gap-2 justify-center mt-6 max-w-sm">
            {CONNECTIONS.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedConnection(c)}
                className="text-xs px-3 py-1.5 rounded-full glass-card hover:border-gold-400/50 transition-colors flex items-center gap-1.5 cursor-pointer text-slate-300"
              >
                <ArrowRightLeft className="w-3 h-3 text-gold-400" />
                {c.title.replace(' ↔ ', ' - ')}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Dynamic Explanations */}
        <div className="lg:col-span-6 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {selectedConnection ? (
              <motion.div
                key={selectedConnection.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card-gold p-6 rounded-2xl border space-y-6"
              >
                <div className="flex items-center gap-3">
                  <ArrowRightLeft className="w-6 h-6 text-gold-400 animate-pulse" />
                  <h3 className="text-xl font-semibold text-white">
                    {selectedConnection.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">Mâu thuẫn lợi ích</h4>
                    <p className="text-slate-300 font-light mt-1 text-sm md:text-base">
                      {selectedConnection.conflict}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">Điểm giao thoa lợi ích</h4>
                    <p className="text-slate-300 font-light mt-1 text-sm md:text-base">
                      {selectedConnection.common}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 text-xs text-slate-400 italic">
                    {selectedConnection.detail}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card p-8 rounded-2xl border border-dashed border-white/10 text-center py-16 text-slate-400 space-y-3"
              >
                <ArrowRightLeft className="w-10 h-10 mx-auto text-slate-500 animate-float-slow" />
                <p className="font-light text-base">Vui lòng click vào các liên kết hoặc nút bấm để khám phá chi tiết mối quan hệ lợi ích.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ChapterLayout>
  );
}
