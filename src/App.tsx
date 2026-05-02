import React, { useState, useEffect } from 'react';
import Navbar, { Hero } from './components/Header';
import AudioPlayer from './components/AudioPlayer';
import JournalSection from './components/JournalSection';
import StatusFeed from './components/StatusFeed';
import GuidedSection from './components/GuidedSection';
import RightSidebar from './components/RightSidebar';
import Auth from './components/Auth';
import { auth } from './lib/firebase';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Loader2 } from 'lucide-react';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setInitialLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (initialLoading) {
    return (
      <div className="fixed inset-0 bg-[#fff9f0] flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <img src="https://em-content.zobj.net/source/apple/391/tangerine_1f34a.png" alt="Logo" className="w-20 h-20 animate-bounce" />
          <div className="w-48 h-1.5 bg-orange-100 rounded-full overflow-hidden">
            <div className="w-full h-full bg-[#f26622] animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-[#fff9f0] font-sans text-[#2d2d2d] selection:bg-[#f26622]/10 selection:text-[#f26622]">
      <Navbar />
      
      <main className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#8e8e8e] mb-10 px-2">
            <span className="hover:text-[#f26622] cursor-pointer transition-colors">4 Chương</span>
            <span className="text-[#e2e2e2] mx-1 opacity-50">›</span>
            <span className="hover:text-[#f26622] cursor-pointer transition-colors">Hạ — Quản trị biến cố</span>
            <span className="text-[#e2e2e2] mx-1 opacity-50">›</span>
            <span className="text-[#f26622]">Podcast</span>
          </div>

          <Hero />

          <div className="flex flex-col xl:flex-row gap-12 items-start mt-12">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0 w-full">
              <div className="mb-16">
                <AudioPlayer />
              </div>
              
              <div className="mb-16">
                <GuidedSection />
              </div>

              <div className="mb-20">
                <JournalSection />
              </div>
              
              <div className="mb-20">
                <StatusFeed />
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="w-full xl:w-[340px] shrink-0 xl:sticky xl:top-28">
               <RightSidebar />
            </aside>
          </div>
        </motion.div>
      </main>

      <footer className="bg-white/40 border-t border-[#e2e2e2] py-20 mt-20">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-5">
             <img src="https://em-content.zobj.net/source/apple/391/tangerine_1f34a.png" alt="Logo" className="w-12 h-12" />
             <div>
                <p className="font-display font-bold text-2xl tracking-tight">Nhật ký Quả Quýt</p>
                <p className="text-[11px] text-[#8e8e8e] font-bold uppercase tracking-[0.15em] opacity-60">Lắng nghe chính mình, từng chút một.</p>
             </div>
          </div>
          <div className="flex flex-wrap justify-center gap-10 text-[11px] font-bold text-[#8e8e8e] uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-[#f26622] transition-colors">Trang chủ</a>
            <a href="#" className="hover:text-[#f26622] transition-colors">Thư viện</a>
            <a href="#" className="hover:text-[#f26622] transition-colors">Cộng đồng</a>
            <a href="#" className="hover:text-[#f26622] transition-colors">Về chúng tôi</a>
          </div>
          <p className="text-[11px] text-[#8e8e8e]/40 font-bold uppercase tracking-widest text-center md:text-right">© 2026 Nhật ký Quả Quýt</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
