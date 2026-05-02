import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Lock, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import type { Track } from '../types';

const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Khi đời làm mình nóng rát',
    subtitle: 'Chương Hạ — Quản trị biến cố',
    duration: '07:12',
    audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2073',
  },
  {
    id: '2',
    title: 'Nỗi buồn không phải kẻ thù',
    subtitle: 'Hạ — Quản trị biến cố',
    duration: '06:45',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/01/21/audio_31b51829e0.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=2070',
    locked: true,
  },
  {
    id: '3',
    title: 'Học cách ôm lấy chính mình',
    subtitle: 'Hạ — Quản trị biến cố',
    duration: '08:20',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c97693f18e.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=2070',
    locked: true,
  },
];

export default function AudioPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = MOCK_TRACKS[currentTrackIndex];

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle track changing
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => console.log("Playback error", e));
        }
      }
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(err => {
            console.error("Play failed:", err);
            setIsPlaying(false);
          });
      }
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current && audioRef.current.duration) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
      setProgress(newProgress);
    }
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime += seconds;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
      <div className="lg:col-span-2 glass-card p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left shadow-[0_20px_80px_-15px_rgba(242,102,34,0.1)] border-none">
        <div className="w-full md:w-64 h-64 shrink-0 overflow-hidden rounded-[40px] shadow-[0_30px_60px_-10px_rgba(242,102,34,0.2)]">
          <img 
            src={currentTrack.coverUrl} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 flex flex-col justify-center w-full">
          <div className="flex items-center justify-center md:justify-start gap-2 text-brand-orange mb-3">
             <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
             <span className="text-[10px] font-bold uppercase tracking-[0.25em] opacity-80">Podcast • {currentTrack.duration}</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-[1.2] mb-4 text-[#2d2d2d]" title={currentTrack.title}>
            {currentTrack.title}
          </h2>
          <p className="text-[#8e8e8e] font-medium mb-10 text-sm">{currentTrack.subtitle}</p>
          
          <div className="relative mb-8 w-full mr-2">
            <div className="flex items-end gap-[2px] md:gap-[3px] h-14 mb-4 justify-between px-1">
              {[...Array(40)].map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-[2px] md:w-[3px] rounded-full transition-all duration-300",
                    i / 40 < progress / 100 ? "bg-[#f26622]" : "bg-[#e2e2e2]"
                  )} 
                  style={{ 
                    height: `${20 + Math.abs(Math.sin(i * 0.4 + (isPlaying ? Date.now() * 0.001 : 0))) * 80}%`,
                    opacity: i / 40 < progress / 100 ? 1 : 0.5
                  }} 
                />
              ))}
            </div>
            
            <input 
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleProgressChange}
              className="absolute inset-0 w-full opacity-0 cursor-pointer h-14"
            />
            
            <div className="flex justify-between text-[11px] font-bold text-brand-muted/70 tracking-widest mt-2 uppercase">
              <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ':' + String(Math.floor(audioRef.current.currentTime % 60)).padStart(2, '0') : '0:00'}</span>
              <span>{currentTrack.duration}</span>
            </div>
          </div>

          <audio 
            ref={audioRef}
            src={currentTrack.audioUrl}
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />

          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-4 md:gap-8">
              <button 
                onClick={() => skipTime(-15)}
                className="text-[#8e8e8e] hover:text-[#f26622] transition-all p-2 rounded-full"
              >
                <div className="relative flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 stroke-[2.5]" />
                  <span className="absolute text-[7px] font-bold pb-0.5">15</span>
                </div>
              </button>
              
              <button onClick={() => setCurrentTrackIndex(prev => Math.max(0, prev - 1))} className="text-[#2d2d2d]/50 hover:text-[#f26622] transition-colors">
                <SkipBack className="w-5 h-5 fill-current" />
              </button>
              
              <button 
                onClick={togglePlay}
                className="w-14 h-14 bg-[#f26622] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#f26622]/40 hover:scale-105 active:scale-95 transition-all"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 translate-x-0.5 fill-current" />}
              </button>
              
              <button onClick={() => setCurrentTrackIndex(prev => Math.min(MOCK_TRACKS.length - 1, prev + 1))} className="text-[#2d2d2d]/50 hover:text-[#f26622] transition-colors">
                <SkipForward className="w-5 h-5 fill-current" />
              </button>

              <button 
                onClick={() => skipTime(15)}
                className="text-[#8e8e8e] hover:text-[#f26622] transition-all p-2 rounded-full"
              >
                <div className="relative flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 stroke-[2.5] scale-x-[-1]" />
                  <span className="absolute text-[7px] font-bold pb-0.5">15</span>
                </div>
              </button>
            </div>
            
            <div className="flex items-center gap-3 text-[#8e8e8e] shrink-0 w-max ml-auto md:ml-0">
              <Volume2 className="w-5 h-5 shrink-0" />
              <div className="w-20 md:w-28 h-1.5 bg-[#e2e2e2] rounded-full relative cursor-pointer group shrink-0">
                 <div className="absolute left-0 top-0 h-full bg-[#f26622] rounded-full transition-all" style={{ width: `${volume * 100}%` }} />
                 <input 
                  type="range" 
                  min="0" max="1" step="0.01" 
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="absolute inset-0 w-full opacity-0 z-10 cursor-pointer"
                 />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mini List moved or refined */}
      <div className="glass-card p-6 border-none shadow-[0_20px_60px_-15px_rgba(242,102,34,0.05)] bg-white/50">
        <h3 className="text-sm font-display font-bold mb-6 uppercase tracking-widest text-brand-muted/60">Danh sách tập</h3>
        <div className="space-y-1">
          {MOCK_TRACKS.map((track, idx) => (
            <button
              key={track.id}
              disabled={track.locked}
              onClick={() => setCurrentTrackIndex(idx)}
              className={cn(
                "w-full flex items-center gap-4 p-2.5 rounded-2xl transition-all group",
                currentTrackIndex === idx ? "bg-white shadow-sm border border-brand-border/40" : "bg-transparent border border-transparent hover:bg-brand-orange/[0.02]"
              )}
            >
              <div className="w-12 h-12 shrink-0 overflow-hidden rounded-xl shadow-sm bg-brand-border">
                <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className={cn("text-xs font-bold truncate mb-0.5", currentTrackIndex === idx ? "text-brand-orange" : "text-brand-text/80")}>
                  {idx + 1}. {track.title}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-brand-muted/60 uppercase tracking-widest">{track.duration}</span>
                  {track.locked && <Lock className="w-3 h-3 text-brand-muted/40" />}
                </div>
              </div>
              {currentTrackIndex === idx && (
                 <div className="flex gap-0.5 items-end h-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-[2px] bg-brand-orange animate-pulse" style={{ height: `${40 + Math.random() * 60}%`, animationDelay: `${i * 0.1}s` }} />
                    ))}
                 </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
