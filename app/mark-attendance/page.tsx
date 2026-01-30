"use client";
import { useState, useEffect } from "react";
import Webcam from "react-webcam";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { LayoutDashboard, ShieldCheck, UserCheck } from "lucide-react";

export default function MarkAttendance() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const router = useRouter();

  const handleDetect = () => {
    if (count < 44) {
      const newId = `ID-2024-${Math.floor(Math.random() * 9000) + 1000}`;
      setCount(c => c + 1);
      setHistory(h => [newId, ...h].slice(0, 5));
    }
  };

  useEffect(() => {
    if (count >= 44) setTimeout(() => router.push('/report'), 2000);
  }, [count, router]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden">
      <div className="mesh-bg" />
      
      {/* Left: Interactive Camera Lab */}
      <div className="flex-[3] p-8 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-cyan-400">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">SESSION: BSCS-8B</h1>
              <p className="text-xs text-slate-500 font-mono">ENCRYPTED STREAM_01</p>
            </div>
          </div>
          <div className="glass-card px-6 py-2 rounded-full border-emerald-500/20 text-emerald-400 flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" /> LIVE ANALYSIS
          </div>
        </div>

        <div className="relative flex-1 rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl bg-black">
          <div className="scan-bar" />
          <Webcam audio={false} className="w-full h-full object-cover opacity-80" />
          
          {/* Facial Landmarks Overlay (Visual Mockup) */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
             <div className="w-64 h-64 border-2 border-cyan-500/30 rounded-full animate-ping" />
          </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDetect}
          className="mt-8 bg-gradient-to-r from-cyan-600 to-blue-700 py-6 rounded-[2rem] text-white font-black text-xl tracking-widest shadow-xl shadow-cyan-900/20"
        >
          TRIGGER FACE RECOGNITION
        </motion.button>
      </div>

      {/* Right: Intelligence Panel */}
      <div className="flex-1 glass-card border-l border-white/5 p-10 flex flex-col">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
          <ShieldCheck className="text-cyan-400" size={20}/> LIVE ANALYTICS
        </h3>

        <div className="space-y-6 flex-1">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Completion</p>
            <div className="flex justify-between items-end mb-2">
              <span className="text-5xl font-black text-white">{count}</span>
              <span className="text-slate-500 text-xl font-bold mb-1">/ 44</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div animate={{ width: `${(count/44)*100}%` }} className="h-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500 uppercase font-bold mb-4">Last Identified</p>
            <div className="space-y-3">
              <AnimatePresence>
                {history.map((id, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={id + i}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <UserCheck size={16} />
                    </div>
                    <span className="font-mono text-sm">{id}</span>
                    <span className="ml-auto text-[10px] text-slate-500">SUCCESS</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}