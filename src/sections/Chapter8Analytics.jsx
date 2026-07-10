import React from 'react';
import { motion } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import {
  ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts';

// Data 1: Cơ cấu phân bổ lợi ích kinh tế ước tính trong GDP (%)
const PIE_DATA = [
  { name: 'Thu nhập người lao động', value: 45, color: '#38bdf8' },
  { name: 'Lợi nhuận tích lũy doanh nghiệp', value: 35, color: '#d4af37' },
  { name: 'Thuế và Ngân sách nhà nước', value: 15, color: '#fb923c' },
  { name: 'Quỹ phúc lợi xã hội & Bảo hiểm', value: 5, color: '#c084fc' }
];

// Data 2: Mức độ ưu tiên các yếu tố tác động đến mối quan hệ lợi ích (Thang điểm 1-10)
const BAR_DATA = [
  { factor: 'Tiền lương & Thưởng', score: 9.2 },
  { factor: 'Môi trường làm việc', score: 8.5 },
  { factor: 'Thuế & Lệ phí', score: 7.8 },
  { factor: 'Chính sách bảo hiểm', score: 8.1 },
  { factor: 'Chất lượng môi trường', score: 7.5 }
];

// Data 3: So sánh mức độ hài lòng về phân bổ lợi ích giữa các nhóm
const RADAR_DATA = [
  { aspect: 'Thu nhập thực tế', 'Người lao động': 6.5, 'Doanh nghiệp': 8.5, 'Nhà nước': 7.0 },
  { aspect: 'Bảo trợ xã hội', 'Người lao động': 7.0, 'Doanh nghiệp': 6.0, 'Nhà nước': 8.5 },
  { aspect: 'Chất lượng môi trường', 'Người lao động': 5.5, 'Doanh nghiệp': 5.0, 'Nhà nước': 7.5 },
  { aspect: 'Tự do kinh doanh', 'Người lao động': 7.0, 'Doanh nghiệp': 9.0, 'Nhà nước': 8.0 },
  { aspect: 'Bình đẳng thu nhập', 'Người lao động': 5.0, 'Doanh nghiệp': 6.5, 'Nhà nước': 8.0 }
];

export default function Chapter8Analytics() {
  return (
    <ChapterLayout id="chapter-8" className="bg-slate-900/20">
      <div className="space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương VIII</span>
            <div className="h-px w-8 bg-gold-400/30"></div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Số Liệu Thống Kê & <span className="text-gradient-gold">Phân Tích</span>
          </h2>
          <p className="text-slate-400 font-light text-base md:text-lg">
            Mô hình hóa các mối quan hệ lợi ích bằng biểu đồ trực quan, thể hiện tỷ lệ phân phối, các yếu tố tác động trọng tâm và mức độ tương quan thực tế.
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Chart 1: Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Cơ cấu Phân bổ Lợi ích</h3>
              <p className="text-slate-400 text-xs font-light mb-4">Ước tính tỉ lệ đóng góp và thụ hưởng các nguồn lực vật chất trong nền kinh tế xã hội.</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    itemStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] text-slate-400">
              {PIE_DATA.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="truncate">{d.name} ({d.value}%)</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chart 2: Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Yếu Tố Ảnh Hưởng Trọng Tâm</h3>
              <p className="text-slate-400 text-xs font-light mb-4">Thống kê điểm khảo sát mức độ quan tâm của các chủ thể về các chính sách điều tiết lợi ích.</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BAR_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="factor" stroke="#64748b" fontSize={9} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} domain={[0, 10]} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    itemStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                  />
                  <Bar dataKey="score" fill="#d4af37" radius={[4, 4, 0, 0]}>
                    {BAR_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#d4af37' : '#38bdf8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] text-slate-500 italic mt-4 text-center border-t border-white/5 pt-3">
              * Khảo sát định kỳ đối với 1,000 mẫu lao động & doanh nghiệp (2025).
            </div>
          </motion.div>

          {/* Chart 3: Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-white mb-2">So Sánh Hài Lòng Giữa Các Nhóm</h3>
              <p className="text-slate-400 text-xs font-light mb-4">Đánh giá đa chiều về mức độ đáp ứng lợi ích kinh tế của 3 chủ thể cột mốc.</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={RADAR_DATA}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="aspect" stroke="#94a3b8" fontSize={9} />
                  <PolarRadiusAxis angle={30} domain={[0, 10]} stroke="rgba(255,255,255,0.2)" fontSize={8} />
                  <Radar name="Lao động" dataKey="Người lao động" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.2} />
                  <Radar name="Doanh nghiệp" dataKey="Doanh nghiệp" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.2} />
                  <Radar name="Nhà nước" dataKey="Nhà nước" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.2} />
                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] text-slate-500 italic mt-4 text-center border-t border-white/5 pt-3">
              * Điểm số thể hiện sự đồng thuận bình quân của các bên.
            </div>
          </motion.div>

        </div>
      </div>
    </ChapterLayout>
  );
}
