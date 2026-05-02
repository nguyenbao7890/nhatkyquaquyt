import React from 'react';
import { Brain, Heart, Wind, ChevronRight, PenTool, Share2, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

export default function GuidedSection() {
  const steps = [
    {
      id: 1,
      title: 'Nhận diện',
      desc: 'Điều đang xảy ra với em là sự kiện... hay là cách em đang diễn giải nó?',
      icon: <Brain className="w-6 h-6 text-brand-muted" />,
      tag: 'Dành 30 giây để nghĩ',
    },
    {
      id: 2,
      title: 'Gọi tên cảm xúc',
      desc: 'Hôm nay, em đang cảm thấy điều gì nhiều nhất?',
      icon: <Heart className="w-6 h-6 text-brand-muted" />,
      options: [
        { label: 'Buồn', color: 'bg-blue-100 text-blue-600 border-blue-200' },
        { label: 'Giận', color: 'bg-red-100 text-red-600 border-red-200' },
        { label: 'Lo âu', color: 'bg-amber-100 text-amber-600 border-amber-200' },
      ]
    },
    {
      id: 3,
      title: '3 bước hồi phục',
      desc: 'Thử ngay 3 bước nhỏ để lấy lại sự bình an',
      icon: <Wind className="w-6 h-6 text-brand-muted" />,
      substeps: [
        { title: 'Dừng lại', detail: 'Dừng phản ứng ngay khi cảm xúc bùng lên.', icon: '☁️' },
        { title: 'Gọi tên', detail: 'Nói với mình: "Mình đang buồn", "Mình đang rất mệt".', icon: '❤️' },
        { title: 'Hành động nhỏ', detail: 'Uống nước, đi bộ, viết ra hoặc nhắn cho người tin cậy.', icon: '☕' },
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
      <div className="lg:col-span-2 glass-card p-8">
        <div className="flex items-center gap-2 mb-8">
           <img src="https://em-content.zobj.net/source/apple/391/leaf-fluttering-in-wind_1f343.png" alt="Leaf" className="w-6 h-6" />
           <h3 className="text-xl font-display font-bold">Nghe có hướng dẫn</h3>
        </div>
        
        <div className="space-y-12 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-brand-border">
          {steps.map((step) => (
            <div key={step.id} className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold shadow-lg shadow-brand-orange/20 z-10">
                {step.id}
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-cream border border-brand-border flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{step.title}</h4>
                    <p className="text-brand-muted text-sm max-w-md">{step.desc}</p>
                  </div>
                </div>
                
                {step.tag && (
                  <div className="bg-brand-cream border border-brand-border px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 w-fit">
                    <Coffee className="w-3.5 h-3.5 text-brand-orange" /> {step.tag}
                  </div>
                )}

                {step.options && (
                  <div className="flex gap-2">
                    {step.options.map(opt => (
                      <button key={opt.label} className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all hover:scale-105 ${opt.color}`}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {step.substeps && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  {step.substeps.map(sub => (
                    <div key={sub.title} className="bg-brand-cream/50 border border-brand-border rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{sub.icon}</span>
                        <h5 className="font-bold text-sm">{sub.title}</h5>
                      </div>
                      <p className="text-[11px] leading-relaxed text-brand-muted">{sub.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {/* Quote Card */}
        <div className="glass-card p-6 border-l-4 border-l-brand-orange relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <img src="https://em-content.zobj.net/source/apple/391/tangerine_1f34a.png" alt="Orange" className="w-32 h-32" />
          </div>
          <span className="text-4xl font-serif text-brand-orange/20 absolute top-2 left-2 italic">“</span>
          <p className="relative z-10 text-brand-text font-medium leading-relaxed italic pt-4">
            Có những mùa hạ không đi qua bằng tiếng cười, mà đi qua bằng những lần ta đủ can đảm để ngồi yên cùng chính mình.
          </p>
          <div className="mt-4 flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
             <span className="text-xs font-bold text-brand-orange uppercase">Câu nói hôm nay</span>
          </div>
        </div>

        {/* Action Cards */}
        <div className="space-y-3">
          <h3 className="text-lg font-display font-bold flex items-center gap-2 mb-4">
             <img src="https://em-content.zobj.net/source/apple/391/palm-tree_1f334.png" alt="Orange" className="w-5 h-5" />
             Thực hành ngay
          </h3>
          {[
            { icon: <PenTool className="w-4 h-4" />, text: 'Viết 3 điều em đang cảm thấy' },
            { icon: <Heart className="w-4 h-4" />, text: 'Nhắn cho một người tin cậy' },
            { icon: <Wind className="w-4 h-4" />, text: 'Nghỉ 5 phút thở sâu' },
          ].map((action, i) => (
            <button key={i} className="w-full flex items-center justify-between p-4 bg-white border border-brand-border rounded-2xl hover:bg-brand-cream transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-cream flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all">
                  {action.icon}
                </div>
                <span className="text-sm font-semibold">{action.text}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </button>
          ))}
        </div>

        <button className="w-full bg-brand-orange text-white p-6 rounded-3xl shadow-xl shadow-brand-orange/20 flex items-center justify-between group hover:scale-[1.02] transition-all">
           <div className="text-left">
              <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Viết vào Nhật ký</p>
              <p className="text-xl font-display font-bold">Quả Quýt</p>
           </div>
           <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <PenTool className="w-6 h-6" />
           </div>
        </button>
      </div>
    </div>
  );
}
