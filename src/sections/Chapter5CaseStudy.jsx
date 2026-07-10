import React from 'react';
import { motion } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import { Landmark, TrendingUp, HelpCircle, ShieldAlert, Award, MessageSquare } from 'lucide-react';

const TIMELINE_DATA = [
  {
    year: '2020',
    title: 'Mâu Thuẫn Thuế VAT & Chiết Khấu',
    icon: ShieldAlert,
    side: 'left',
    speech: 'Lương tài xế tụt dốc, Grab tăng chiết khấu lên gần 30%!',
    content: 'Chính phủ áp dụng Nghị định 126 thay đổi cách tính thuế VAT đối với Grab (tính trên toàn bộ doanh thu cuốc xe thay vì chỉ phần chia sẻ của tài xế). Grab lập tức điều chỉnh tăng mức khấu trừ trên mỗi chuyến đi, làm dấy lên làn sóng phản đối mạnh mẽ từ hàng nghìn tài xế tắt app đình công tại Hà Nội và TP.HCM.',
    quote: 'Nghị định 126/2020/NĐ-CP thay đổi cách tính thuế VAT dịch vụ gọi xe công nghệ.'
  },
  {
    year: '2021',
    title: 'Ảnh Hưởng Nặng Nề Từ Đại Dịch',
    icon: MessageSquare,
    side: 'right',
    speech: 'Chúng tôi cần gói hỗ trợ để bám trụ qua mùa dịch!',
    content: 'Dưới áp lực của giãn cách xã hội kéo dài, thu nhập tài xế giảm sâu về 0. Lúc này, mâu thuẫn tạm thời lắng xuống, thay vào đó là nỗ lực đàm phán phân bổ lại quỹ hỗ trợ từ Grab dành cho tài xế gặp khó khăn. Mối quan hệ chuyển dịch từ đối đầu sang hỗ trợ sinh tồn.',
    quote: 'Grab tung ra gói hỗ trợ hơn 80 tỷ đồng hỗ trợ đối tác tài xế vượt dịch.'
  },
  {
    year: '2022',
    title: 'Bão Giá Xăng Dầu & Phí Nắng Nóng',
    icon: TrendingUp,
    side: 'left',
    speech: 'Giá xăng tăng kỷ lục, Grab áp phí nắng nóng vô lý!',
    content: 'Giá xăng tăng phi mã khiến chi phí vận hành của tài xế tăng 30-40%. Grab tăng nhẹ cước phí và áp dụng phụ phí "nắng nóng gay gắt" (5,000đ/chuyến). Xã hội và dư luận phản ứng dữ dội vì cho rằng Grab lợi dụng thời tiết để trục lợi, trong khi tài xế không được hưởng trọn vẹn phần phụ phí này.',
    quote: 'Người tiêu dùng kêu gọi tẩy chay các loại phụ phí thiếu minh bạch.'
  },
  {
    year: '2023',
    title: 'Thương Lượng & Đối Thoại Chính Sách',
    icon: Landmark,
    side: 'right',
    speech: 'Cần một công đoàn bảo vệ quyền lợi tài xế công nghệ!',
    content: 'Tổng Liên đoàn Lao động Việt Nam phối hợp với các bên tổ chức các buổi đối thoại chính sách. Yêu cầu làm rõ vị thế pháp lý của tài xế (là "đối tác độc lập" hay "người lao động phụ thuộc") để bảo vệ họ bằng các chính sách bảo hiểm xã hội tự nguyện và hạn chế tình trạng Grab đơn phương khóa tài khoản.',
    quote: 'Thành lập nghiệp đoàn tài xế công nghệ thí điểm tại một số thành phố lớn.'
  },
  {
    year: 'Tương Lai',
    title: 'Mô Hình Hợp Tác Bền Vững',
    icon: Award,
    side: 'left',
    speech: 'Chia sẻ lợi ích công bằng để cùng đi đường dài.',
    content: 'Xu hướng tất yếu hướng đến sự cân bằng lợi ích 3 bên: Grab duy trì mức chiết khấu hợp lý và minh bạch thuật toán; Tài xế được đảm bảo an sinh xã hội cơ bản; Khách hàng được thụ hưởng dịch vụ với giá cả ổn định và chất lượng tương xứng.',
    quote: 'Chính sách phát triển kinh tế số hài hòa, lấy con người làm trung tâm.'
  }
];

export default function Chapter5CaseStudy() {
  return (
    <ChapterLayout id="chapter-5" className="bg-slate-950/60">
      <div className="space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương V</span>
            <div className="h-px w-8 bg-gold-400/30"></div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Câu Chuyện Thực Tế: <br />
            <span className="text-gradient-gold">Grab & Tài Xế Công Nghệ</span>
          </h2>
          <p className="text-slate-400 font-light text-base md:text-lg">
            Đi qua dòng lịch sử tranh chấp và thương lượng lợi ích kinh tế điển hình tại Việt Nam giữa Nền tảng số, Người lao động và sự điều tiết của Nhà nước.
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-white/10 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-px md:before:bg-white/10 max-w-4xl mx-auto pl-6 md:pl-0">
          {TIMELINE_DATA.map((item, idx) => {
            const Icon = item.icon;
            const isLeft = item.side === 'left';

            return (
              <div key={idx} className="relative mb-16 last:mb-0">
                {/* Timeline node dot */}
                <div className="absolute -left-[31px] md:left-1/2 md:-translate-x-1/2 top-2 z-10 w-4 h-4 rounded-full border-2 border-gold-400 bg-slate-950 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
                </div>

                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-start ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                  {/* Card Section */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className={`glass-card p-6 rounded-2xl border border-white/5 space-y-4 hover:border-gold-400/30 transition-all ${
                      isLeft ? 'md:col-start-1' : 'md:col-start-2'
                    }`}
                  >
                    <div className={`flex items-center gap-3 ${isLeft ? 'md:flex-row-reverse' : 'flex-row'}`}>
                      <div className="p-2.5 rounded-xl bg-white/5 text-gold-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gold-400 tracking-wider uppercase">{item.year}</span>
                        <h3 className="text-lg font-bold text-white mt-0.5">{item.title}</h3>
                      </div>
                    </div>

                    <p className="text-slate-300 font-light text-sm leading-relaxed">
                      {item.content}
                    </p>

                    {/* Speech bubble style */}
                    <div className={`p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-sky-300 font-light flex items-center gap-2 ${
                      isLeft ? 'md:justify-end' : 'justify-start'
                    }`}>
                      <span className="italic">"{item.speech}"</span>
                    </div>

                    {/* Quote box */}
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest border-t border-white/5 pt-3">
                      💡 {item.quote}
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ChapterLayout>
  );
}
