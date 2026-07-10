import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ChapterLayout from '../components/ChapterLayout';
import Modal from '../components/Modal';
import { HardHat, Factory, Landmark, Users2, ArrowRight } from 'lucide-react';

const ACTORS_DATA = [
  {
    id: 'worker',
    name: 'Người lao động',
    icon: HardHat,
    colorClass: 'text-sky-400 border-sky-500/20 hover:border-sky-500/50 shadow-sky-500/5',
    emoji: '👷',
    desc: 'Lực lượng trực tiếp tạo ra của cải vật chất, sản phẩm cho xã hội.',
    details: {
      definition: 'Người lao động là những người bán sức lao động (thể lực hoặc trí lực) để nhận tiền công, tiền lương nhằm phục vụ các nhu cầu tiêu dùng cá nhân và gia đình.',
      role: 'Đóng vai trò quyết định trong việc vận hành công cụ sản xuất, sáng tạo công nghệ mới và thúc đẩy năng suất lao động thực tế.',
      benefits: 'Tiền lương cao hơn, thu nhập ổn định, bảo hiểm xã hội đầy đủ, môi trường làm việc an toàn, lành mạnh và cơ hội thăng tiến.',
      conflicts: 'Mâu thuẫn với doanh nghiệp khi đòi hỏi tăng lương, giảm giờ làm, cải thiện phúc lợi xã hội (điều này làm tăng chi phí của doanh nghiệp).',
      example: 'Tại Việt Nam, các cuộc thương lượng định kỳ của Hội đồng Tiền lương Quốc gia để nâng mức lương tối thiểu vùng nhằm đảm bảo đời sống tối thiểu cho công nhân tại các khu công nghiệp Bình Dương, Đồng Nai.'
    }
  },
  {
    id: 'business',
    name: 'Doanh nghiệp',
    icon: Factory,
    colorClass: 'text-teal-400 border-teal-500/20 hover:border-teal-500/50 shadow-teal-500/5',
    emoji: '🏭',
    desc: 'Chủ thể tổ chức sản xuất, sử dụng lao động và cung cấp hàng hóa.',
    details: {
      definition: 'Doanh nghiệp (người sử dụng lao động/nhà đầu tư) là chủ thể sở hữu tư bản, tư liệu sản xuất, tổ chức kết hợp các yếu tố sản xuất nhằm mục đích thu về lợi nhuận tối đa.',
      role: 'Đóng vai trò động lực tăng trưởng kinh tế, tạo công ăn việc làm, đóng góp ngân sách quốc gia và chuyển giao công nghệ kỹ thuật.',
      benefits: 'Tối ưu hóa chi phí sản xuất, tối đa hóa lợi nhuận thu về, nâng cao thị phần và phát triển thương hiệu bền vững.',
      conflicts: 'Mâu thuẫn với người lao động về tiền lương; mâu thuẫn với nhà nước khi cố gắng tối thiểu hóa tiền thuế phải nộp hoặc trốn tránh các quy chuẩn về bảo vệ môi trường.',
      example: 'Nhiều doanh nghiệp dệt may, da giày tại Việt Nam nỗ lực tự động hóa dây chuyền sản xuất để giảm phụ thuộc vào nhân công và tối ưu chi phí vận hành trước áp lực cạnh tranh toàn cầu.'
    }
  },
  {
    id: 'government',
    name: 'Nhà nước',
    icon: Landmark,
    colorClass: 'text-gold-400 border-gold-500/20 hover:border-gold-500/50 shadow-gold-500/5',
    emoji: '🏛',
    desc: 'Chủ thể quản lý vĩ mô, điều tiết và định hướng nền kinh tế.',
    details: {
      definition: 'Nhà nước đại diện cho quyền lực công, thiết lập luật lệ, quy chuẩn, chính sách kinh tế và giám sát thực thi pháp luật để hướng tới sự thịnh vượng chung.',
      role: 'Kiến tạo môi trường kinh doanh bình đẳng, sửa chữa các thất bại của thị trường, điều tiết phân phối thu nhập và duy trì ổn định kinh tế vĩ mô.',
      benefits: 'Tăng trưởng kinh tế bền vững, duy trì nguồn thu thuế ổn định, công bằng xã hội, an ninh quốc phòng vững chắc.',
      conflicts: 'Cân đối giữa việc thu hút đầu tư (giảm thuế cho doanh nghiệp) và tăng ngân sách công để chi cho an sinh xã hội (đòi hỏi thuế suất cao hơn).',
      example: 'Nhà nước ban hành các gói hỗ trợ thuế tài khóa, miễn giảm thuế thu nhập doanh nghiệp (CIT) để kích cầu đầu tư đồng thời tăng cường thanh tra các hành vi trốn thuế của các tập đoàn đa quốc gia.'
    }
  },
  {
    id: 'society',
    name: 'Xã hội',
    icon: Users2,
    colorClass: 'text-purple-400 border-purple-500/20 hover:border-purple-500/50 shadow-purple-500/5',
    emoji: '👥',
    desc: 'Cộng đồng thụ hưởng trực tiếp và chịu ảnh hưởng gián tiếp.',
    details: {
      definition: 'Xã hội là tập hợp cộng đồng dân cư, người tiêu dùng thụ hưởng thành quả phát triển kinh tế và đồng thời gánh chịu những hệ quả phi kinh tế (như ô nhiễm môi trường).',
      role: 'Đóng vai trò giám sát, phản biện chính sách và định hướng xu hướng tiêu dùng xã hội (tiêu dùng xanh, bảo vệ môi trường).',
      benefits: 'Giá cả hàng hóa ổn định, chất lượng cao, môi trường sống xanh sạch đẹp, an sinh xã hội tốt và khoảng cách giàu nghèo thu hẹp.',
      conflicts: 'Mâu thuẫn với doanh nghiệp khi doanh nghiệp xả thải gây ô nhiễm môi trường hoặc tăng giá sản phẩm thiết yếu vô lý để kiếm lời.',
      example: 'Phong trào tẩy chay hoặc chuyển hướng sang tiêu dùng xanh, hạn chế rác thải nhựa tại các đô thị lớn như Hà Nội, TP.HCM tạo áp lực khiến doanh nghiệp sản xuất phải thay đổi bao bì thân thiện môi trường.'
    }
  }
];

export default function Chapter3Actors() {
  const [activeActor, setActiveActor] = useState(null);

  return (
    <ChapterLayout id="chapter-3" className="bg-slate-950/40">
      <div className="space-y-12">
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <span className="text-gold-400 font-mono text-sm tracking-widest uppercase">Chương III</span>
            <div className="h-px w-8 bg-gold-400/30"></div>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Bốn Chủ Thể <span className="text-gradient-gold">Cốt Lõi</span>
          </h2>
          <p className="text-slate-400 font-light text-base md:text-lg">
            Khám phá vai trò, quyền lợi và mâu thuẫn kinh tế của từng nhân vật trung tâm cấu thành nên bức tranh tổng thể nền kinh tế Việt Nam.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTORS_DATA.map((actor, idx) => {
            const Icon = actor.icon;
            return (
              <motion.div
                key={actor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setActiveActor(actor)}
                className={`glass-card p-6 rounded-2xl border flex flex-col justify-between cursor-pointer group transition-all duration-300 hover:shadow-2xl hover:bg-slate-900/60 ${actor.colorClass}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3.5 rounded-xl bg-white/5 group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl filter saturate-75 group-hover:saturate-100 transition-all">
                      {actor.emoji}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-300 transition-colors">
                    {actor.name}
                  </h3>
                  
                  <p className="text-slate-400 text-sm font-light leading-relaxed">
                    {actor.desc}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold-400 group-hover:text-gold-300 transition-colors">
                  Chi tiết chủ thể
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={activeActor !== null}
        onClose={() => setActiveActor(null)}
        title={activeActor ? `${activeActor.emoji} ${activeActor.name}` : ''}
      >
        {activeActor && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">Định nghĩa</h4>
              <p className="text-slate-300 leading-relaxed font-light">{activeActor.details.definition}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">Vai trò trong nền kinh tế</h4>
                <p className="text-slate-300 leading-relaxed font-light">{activeActor.details.role}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">Lợi ích theo đuổi</h4>
                <p className="text-slate-300 leading-relaxed font-light">{activeActor.details.benefits}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <h4 className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-2">Mâu thuẫn lợi ích chính</h4>
              <p className="text-slate-300 leading-relaxed font-light">{activeActor.details.conflicts}</p>
            </div>

            <div className="pt-4 border-t border-white/5 bg-gold-400/5 p-4 rounded-xl border border-gold-400/10">
              <h4 className="text-xs uppercase tracking-widest text-gold-300 font-semibold mb-2">Ví dụ thực tế tại Việt Nam</h4>
              <p className="text-slate-300 leading-relaxed font-light italic">"{activeActor.details.example}"</p>
            </div>
          </div>
        )}
      </Modal>
    </ChapterLayout>
  );
}
