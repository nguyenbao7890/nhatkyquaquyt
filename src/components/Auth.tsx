import React, { useState } from 'react';
import { auth, db } from '../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { motion } from 'motion/react';
import { LogIn, UserPlus, Mail, Lock, User as UserIcon, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: new Date().toISOString(),
      }, { merge: true });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await updateProfile(user, { displayName });
        
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName,
          photoURL: null,
          createdAt: new Date().toISOString(),
        });
      }
    } catch (err: any) {
      if (err.code === 'auth/operation-not-allowed') {
        setError('Lỗi: Bạn cần bật tính năng "Email/Password" trong Firebase Console.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2073')] bg-cover bg-center">
      <div className="absolute inset-0 bg-[#fff9f0]/70 backdrop-blur-[4px]" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/80 backdrop-blur-xl w-full max-w-md p-10 relative z-10 rounded-[48px] shadow-[0_32px_64px_-16px_rgba(242,102,34,0.2)] border border-white"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#f26622]/10 rounded-full mb-6">
            <img src="https://em-content.zobj.net/source/apple/391/tangerine_1f34a.png" alt="Logo" className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-display font-bold text-[#2d2d2d]">Nhật ký Quả Quýt</h2>
          <p className="text-[#8e8e8e] mt-2 font-medium">Lắng nghe chính mình, từng chút một.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs mb-6 border border-red-100 font-bold"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8e8e8e] ml-2">Họ tên</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8e8e]" />
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-[#fff9f0]/80 border border-[#e2e2e2] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-[#f26622] focus:border-transparent outline-none transition-all text-sm font-medium"
                  placeholder="Nguyễn Văn Quýt"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8e8e8e] ml-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8e8e]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#fff9f0]/80 border border-[#e2e2e2] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-[#f26622] focus:border-transparent outline-none transition-all text-sm font-medium"
                placeholder="quyt@example.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center px-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8e8e8e]">Mật khẩu</label>
              {isLogin && <button type="button" className="text-[10px] font-bold uppercase text-[#f26622] hover:underline">Quên?</button>}
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8e8e]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#fff9f0]/80 border border-[#e2e2e2] rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-[#f26622] focus:border-transparent outline-none transition-all text-sm font-medium"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f26622] text-white rounded-2xl py-4 font-bold shadow-xl shadow-[#f26622]/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-4"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isLogin ? (
              <>
                <LogIn className="w-5 h-5" /> <span>Đăng nhập</span>
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5" /> <span>Tạo tài khoản</span>
              </>
            )}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#e2e2e2]"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest text-[#8e8e8e]">
            <span className="bg-white px-4">HOẶC</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full bg-white border border-[#e2e2e2] text-[#2d2d2d] rounded-2xl py-4 font-bold hover:bg-[#fff9f0] transition-all flex items-center justify-center gap-3"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
          Tiếp tục với Google
        </button>

        <div className="mt-8 text-center">
          {isLogin ? (
            <p className="text-[13px] text-[#8e8e8e] font-medium">
              Chưa có tài khoản?{' '}
              <button 
                onClick={() => setIsLogin(false)}
                className="text-[#f26622] font-bold hover:underline"
              >
                Đăng ký ngay
              </button>
            </p>
          ) : (
            <p className="text-[13px] text-[#8e8e8e] font-medium">
              Đã có tài khoản?{' '}
              <button 
                onClick={() => setIsLogin(true)}
                className="text-[#f26622] font-bold hover:underline"
              >
                Đăng nhập ngay
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
