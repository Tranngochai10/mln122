import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import { HelpCircle, ChevronDown, CheckCircle2, AlertTriangle, UserCheck, ShieldAlert, Award } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'min-wage',
    question: 'Nhà nước quyết định nâng mạnh lương tối thiểu vùng.',
    positive: 'Đời sống người lao động được cải thiện trực tiếp, kích cầu tiêu dùng nội địa, thu hẹp khoảng cách giàu nghèo.',
    negative: 'Gây sức ép lớn lên chi phí sản xuất của các doanh nghiệp sử dụng nhiều nhân công dệt may, lắp ráp, dịch vụ.',
    winner: 'Người lao động phổ thông, hộ gia đình thu nhập thấp.',
    loser: 'Doanh nghiệp nhỏ và vừa, các tập đoàn sản xuất phụ thuộc nhiều vào nhân công giá rẻ.',
    longTerm: 'Thúc đẩy doanh nghiệp tự động hóa dây chuyền, nâng cao năng suất và dịch chuyển cơ cấu kinh tế lên nấc thang giá trị cao hơn.'
  },
  {
    id: 'tech-tax',
    question: 'Chính phủ giảm mạnh thuế thu nhập doanh nghiệp đầu tư công nghệ cao.',
    positive: 'Thu hút nguồn vốn FDI chất lượng cao từ các tập đoàn đa quốc gia như Samsung, Intel, thúc đẩy chuyển giao công nghệ số.',
    negative: 'Sụt giảm tạm thời nguồn thu ngân sách nhà nước ngắn hạn từ thuế thu nhập doanh nghiệp.',
    winner: 'Các tập đoàn công nghệ lớn, startup đổi mới sáng tạo, lực lượng lao động tri thức chất lượng cao.',
    loser: 'Các ngành sản xuất truyền thống không được ưu đãi thuế và người tiêu dùng không thụ hưởng trực tiếp phúc lợi công ngắn hạn.',
    longTerm: 'Xây dựng nền kinh tế số hiện đại, tạo lập vị thế quốc gia vững chắc trong chuỗi cung ứng toàn cầu toàn diện.'
  },
  {
    id: 'agri-price',
    question: 'Nhà nước áp trần giá tối đa đối với nông sản thiết yếu (như gạo, thịt lợn).',
    positive: 'Bình ổn giá cả sinh hoạt, bảo vệ túi tiền người tiêu dùng đô thị nghèo trước nguy cơ lạm phát.',
    negative: 'Làm mất đi động lực sản xuất của nông dân do giá bán bị ép cứng không bù đắp được chi phí phân bón, thức ăn tăng cao.',
    winner: 'Người mua hàng hóa thiết yếu tại các thành phố lớn.',
    loser: 'Bà con nông dân trực tiếp chăn nuôi, trồng trọt và thương lái phân phối nhỏ lẻ.',
    longTerm: 'Dễ dẫn đến hiện tượng đầu cơ tích trữ, thị trường chợ đen xuất hiện và làm sụt giảm nguồn cung sản lượng nông nghiệp thực tế.'
  },
  {
    id: 'soe-privatization',
    question: 'Đẩy mạnh cổ phần hóa, tư nhân hóa các tập đoàn kinh tế nhà nước lớn.',
    positive: 'Tối ưu hiệu quả quản trị doanh nghiệp, xóa bỏ bao cấp trì trệ, thu hút vốn tư nhân nâng cấp cơ sở vật chất.',
    negative: 'Rủi ro thất thoát tài sản công của quốc gia, dễ xảy ra tình trạng sa thải công nhân hàng loạt khi tinh giản bộ máy vận hành.',
    winner: 'Các nhà đầu tư tư nhân, cổ đông lớn, và nền kinh tế trở nên năng động hơn.',
    loser: 'Cựu nhân viên khu vực công mất việc làm hoặc mất phụ cấp ổn định lâu năm.',
    longTerm: 'Cơ cấu lại nền kinh tế hiệu quả hơn, thu hẹp quy mô trực tiếp của Nhà nước để tập trung vào quản lý luật pháp vĩ mô.'
  },
  {
    id: 'green-tax',
    question: 'Áp dụng thuế carbon và phạt nặng các hành vi xả thải gây ô nhiễm môi trường.',
    positive: 'Bảo vệ nguồn tài nguyên thiên nhiên, cải thiện sức khỏe cộng đồng dân cư, thúc đẩy chuyển đổi năng lượng sạch.',
    negative: 'Làm tăng chi phí sản xuất năng lượng, vật liệu (thép, xi măng), đẩy giá bán sản phẩm tiêu dùng tăng theo.',
    winner: 'Toàn xã hội, thế hệ tương lai, các doanh nghiệp năng lượng tái tạo phát triển bền vững.',
    loser: 'Doanh nghiệp sản xuất ô nhiễm truyền thống, người dân chịu chi phí hóa đơn điện nước cao hơn.',
    longTerm: 'Tạo lập nền kinh tế tuần hoàn, xanh sạch, đáp ứng các tiêu chuẩn xuất khẩu khắt khe của EU và Mỹ.'
  }
];

export default function Chapter7Scenarios() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleAccordion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ChapterLayout id="chapter-7" className="bg-slate-950/40">
      <div className="space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương VII</span>
            <div className="h-px w-8 bg-gold-400/30"></div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Kịch Bản <span className="text-gradient-gold">Chính Sách Giả Định</span>
          </h2>
          <p className="text-slate-400 font-light text-base md:text-lg">
            Khám phá xem những thay đổi chính sách vĩ mô sẽ tái phân phối lợi ích kinh tế như thế nào. Click vào từng kịch bản để xem phân tích tác động chi tiết.
          </p>
        </div>

        {/* Scenarios Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {SCENARIOS.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-gold-400/40 bg-slate-900/30' : 'border-white/5 hover:border-white/10'
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer select-none"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-xl mt-0.5 transition-colors ${
                      isOpen ? 'bg-gold-400/10 text-gold-400' : 'bg-white/5 text-slate-400'
                    }`}>
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-gold-500 font-bold font-mono">Tình huống giả định {idx + 1}</span>
                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-gold-300">{item.question}</h3>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-1 rounded-full hover:bg-white/5 text-slate-400"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        {/* Left column: Impacts */}
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-teal-400 font-semibold">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Tác động tích cực (Ngắn hạn)</span>
                            </div>
                            <p className="text-slate-300 font-light leading-relaxed pl-6">{item.positive}</p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-rose-400 font-semibold">
                              <AlertTriangle className="w-4 h-4" />
                              <span>Tác động tiêu cực (Ngắn hạn)</span>
                            </div>
                            <p className="text-slate-300 font-light leading-relaxed pl-6">{item.negative}</p>
                          </div>
                        </div>

                        {/* Right column: Winners, Losers, and Long Term */}
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3.5 rounded-xl bg-teal-500/5 border border-teal-500/10">
                              <div className="flex items-center gap-1.5 text-teal-400 font-semibold text-xs uppercase tracking-wider mb-1">
                                <UserCheck className="w-3.5 h-3.5" />
                                <span>Ai có lợi?</span>
                              </div>
                              <p className="text-slate-300 text-xs font-light leading-relaxed">{item.winner}</p>
                            </div>

                            <div className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/10">
                              <div className="flex items-center gap-1.5 text-rose-400 font-semibold text-xs uppercase tracking-wider mb-1">
                                <ShieldAlert className="w-3.5 h-3.5" />
                                <span>Ai chịu thiệt?</span>
                              </div>
                              <p className="text-slate-300 text-xs font-light leading-relaxed">{item.loser}</p>
                            </div>
                          </div>

                          <div className="p-4 rounded-xl bg-gold-400/5 border border-gold-400/10 space-y-1">
                            <div className="flex items-center gap-1.5 text-gold-400 font-semibold text-xs uppercase tracking-wider">
                              <Award className="w-3.5 h-3.5" />
                              <span>Tác động tích cực dài hạn</span>
                            </div>
                            <p className="text-slate-300 font-light leading-relaxed text-xs">{item.longTerm}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ChapterLayout>
  );
}
