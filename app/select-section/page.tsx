"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Users, GraduationCap, ChevronRight } from "lucide-react";

export default function Select() {
  const router = useRouter();
  
  return (
    <div className="min-h-screen p-12">
      <div className="mesh-bg" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto">
        <header className="mb-16">
          <h2 className="text-5xl font-black text-white mb-2">My Classes</h2>
          <div className="h-1 w-20 bg-cyan-500 rounded-full" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {['BSCS-8B'].map((section, i) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => router.push('/mark-attendance')}
              className="glass-card p-8 rounded-3xl cursor-pointer group hover:border-cyan-500/50 transition-all"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="p-4 bg-indigo-500/10 rounded-2xl text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <GraduationCap size={32} />
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Now</span>
                  <p className="text-emerald-400 font-mono text-sm">● Online</p>
                </div>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-2">{section}</h3>
              <p className="text-slate-400 flex items-center gap-2 mb-8">
                <Users size={16} /> 44 Registered Students
              </p>

              <div className="flex items-center gap-2 text-cyan-400 font-bold group-hover:gap-4 transition-all">
                Mark Attendance <ChevronRight size={20} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}