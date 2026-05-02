import React from 'react';
import { Quote, ChevronRight, CheckSquare, Pencil, Clock, PenTool, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export default function RightSidebar() {
  return (
    <div className="space-y-8">
      {/* Quote of the day */}
      <div className="glass-card p-8 border-none bg-orange-50/50 shadow-[0_20px_60px_-15px_rgba(242,102,34,0.05)]">
        <div className="flex gap-2 text-brand-orange mb-4">
          <Quote className="w-5 h-5 fill-current" />
          <Quote className="w-5 h-5 fill-current" />
        </div>
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-muted mb-4">Câu nói hôm nay</h4>
        <p className="text-brand-text leading-relaxed font-medium">
          Có những mùa hạ không đi qua bằng tiếng cười, mà đi qua bằng những lần ta đủ can đảm để ngồi yên cùng chính mình.
        </p>
        <div className="mt-8 flex justify-end">
           <img src="https://em-content.zobj.net/source/apple/391/tangerine_1f34a.png" alt="Tangerine" className="w-10 h-10 rotate-12 drop-shadow-sm" />
        </div>
      </div>

      {/* Practice now */}
      <div className="glass-card p-8 border-none bg-white shadow-[0_30px_70px_-20px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-3 mb-8">
           <div className="w-1.5 h-10 bg-brand-orange rounded-full" />
           <h4 className="text-lg font-display font-bold">Thực hành ngay</h4>
        </div>
        
        <div className="space-y-4">
          <PracticeItem 
            icon={<Pencil className="w-4 h-4" />}
            title="Viết 3 điều em đang cảm thấy"
          />
          <PracticeItem 
            icon={<Sparkles className="w-4 h-4" />}
            title="Nhắn cho một người tin cậy"
          />
          <PracticeItem 
            icon={<Clock className="w-4 h-4" />}
            title="Nghỉ 5 phút thở sâu"
          />
        </div>
      </div>

      {/* Write to journal button */}
      <button className="w-full group relative overflow-hidden bg-brand-orange p-1 rounded-3xl transition-transform hover:scale-[1.02] active:scale-[0.98]">
        <div className="bg-brand-orange text-white px-8 py-5 rounded-[22px] font-bold flex items-center justify-between">
          <div className="text-left">
            <p className="text-[10px] uppercase tracking-widest opacity-80 mb-1">Viết vào</p>
            <p className="text-lg">Nhật ký Quả Quýt</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <PenTool className="w-6 h-6" />
          </div>
        </div>
      </button>

      {/* Back button */}
      <button className="w-full py-4 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-muted hover:text-brand-orange transition-colors flex items-center justify-center gap-3 bg-brand-cream/30 rounded-2xl">
        <div className="w-1.5 h-1.5 rounded-full bg-brand-muted group-hover:bg-brand-orange" />
        Quay lại hoạt động
      </button>
    </div>
  );
}

function PracticeItem({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-brand-cream/20 hover:bg-brand-orange/[0.03] transition-all border border-transparent hover:border-brand-orange/10 group">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-muted/60 group-hover:text-brand-orange transition-colors">
          {icon}
        </div>
        <span className="text-sm font-bold text-brand-text/80 group-hover:text-brand-orange transition-colors">{title}</span>
      </div>
      <ChevronRight className="w-4 h-4 text-brand-muted/30 group-hover:text-brand-orange transition-all" />
    </button>
  );
}
