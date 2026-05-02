import React from 'react';
import { auth } from '../lib/firebase';
import { LogOut, Search, Bell, User as UserIcon, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const user = auth.currentUser;

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/90 backdrop-blur-xl border-b border-brand-border/40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex justify-between h-24 items-center">
          <div className="flex items-center gap-14">
            <div className="flex items-center gap-3">
              <img src="https://em-content.zobj.net/source/apple/391/tangerine_1f34a.png" alt="Logo" className="w-9 h-9 drop-shadow-sm" />
              <div className="flex flex-col">
                <span className="text-xl font-display font-bold text-brand-text leading-none mb-0.5">Nhật ký Quả Quýt</span>
                <div className="h-0.5 w-full bg-brand-orange/10 rounded-full" />
              </div>
            </div>
            
            <div className="hidden lg:flex gap-10">
              {['Trang chủ', 'Test EQ', '4 Chương', 'Thư viện', 'Cộng đồng', 'Về chúng tôi'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className={cn(
                    "text-[13px] font-bold uppercase tracking-[0.1em] transition-all hover:text-brand-orange relative py-1",
                    item === '4 Chương' ? "text-brand-orange after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-0.5 after:bg-brand-orange after:rounded-full" : "text-brand-muted/70"
                  )}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center text-brand-muted/60 hover:text-brand-orange transition-colors">
                <Search className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center text-brand-muted/60 hover:text-brand-orange transition-colors relative">
                <Bell className="w-5 h-5 stroke-[2.5]" />
                <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-orange rounded-full border-2 border-brand-cream" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 pl-6 border-l border-brand-border/60">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-[#2d2d2d]">{user?.displayName || 'Người dùng'}</p>
                <button 
                  onClick={() => auth.signOut()}
                  className="text-[10px] uppercase tracking-wider text-[#8e8e8e] hover:text-red-500 flex items-center gap-1 justify-end transition-colors font-bold"
                >
                  Đăng xuất <LogOut className="w-2.5 h-2.5" />
                </button>
              </div>
              <div className="w-11 h-11 rounded-full bg-brand-orange/5 border-2 border-brand-orange/20 overflow-hidden flex items-center justify-center p-0.5 shadow-sm group cursor-pointer hover:border-brand-orange/40 transition-all">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover rounded-full" />
                ) : (
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-brand-orange" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Hero() {
  return (
    <div className="relative h-[560px] rounded-[64px] overflow-hidden mb-12 shadow-[0_40px_100px_-20px_rgba(242,102,34,0.3)]">
      <img 
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2073" 
        alt="Summer Beach" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      
      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-block px-5 py-1.5 bg-[#f26622] rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8 shadow-xl">
            CHƯƠNG Hạ
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.05] mb-6 tracking-tight">
            Khi đời làm<br />mình nóng rát
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-md font-medium leading-relaxed">
            Một đoạn dừng lại để em không bị cảm xúc cuốn đi. Trở về với chính mình giữa nắng hạ gay gắt.
          </p>
          
          <button className="bg-[#f26622] text-white px-10 py-5 rounded-full font-bold shadow-2xl shadow-[#f26622]/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 group">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <Play className="w-4 h-4 fill-white translate-x-0.5" />
            </div>
            <span className="text-lg">Nghe khi sẵn sàng</span>
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-12 flex gap-4 hidden lg:flex items-center">
         <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mr-4">Podcast • 01</div>
         {[...Array(3)].map((_, i) => (
           <div key={i} className={cn(
             "w-3 h-3 rounded-full border-2 transition-all duration-500",
             i === 0 ? "bg-white border-white scale-125" : "border-white/30"
           )} />
         ))}
      </div>
    </div>
  );
}
