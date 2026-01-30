"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function Welcome() {
  const router = useRouter();
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="mesh-bg" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 rounded-[2.5rem] w-full max-w-lg text-center relative overflow-hidden"
      >
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-cyan-500/20"
        >
          <ShieldCheck size={48} className="text-white" />
        </motion.div>

        <h1 className="text-4xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
          VISION GATE
        </h1>
        <p className="text-slate-400 text-lg mb-12">Human Facial Recognition Attendance</p>

        <motion.button 
          whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push('/select-section')}
          className="w-full py-5 rounded-2xl bg-white text-black font-extrabold text-lg flex items-center justify-center gap-3 transition-all hover:bg-cyan-50"
        >
          Teacher Portal <ArrowRight size={20} />
        </motion.button>

        <div className="mt-8 flex justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold"></span>
        </div>
      </motion.div>
    </main>
  );
}