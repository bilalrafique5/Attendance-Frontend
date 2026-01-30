"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-emerald-950 text-white p-8 flex flex-col items-center">
      <motion.div 
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        className="max-w-2xl w-full bg-emerald-900/50 p-10 rounded-3xl border border-emerald-500/30 text-center"
      >
        <CheckCircle className="mx-auto text-emerald-400 mb-4" size={64} />
        <h1 className="text-3xl font-bold mb-2">Attendance Completed</h1>
        <p className="text-emerald-200 mb-8">Section BSCS-8B | Date: {new Date().toLocaleDateString()}</p>

        <div className="bg-emerald-800/40 p-6 rounded-2xl mb-8">
          <div className="flex justify-between border-b border-emerald-700 pb-2 mb-2">
            <span>Total Students</span>
            <span className="font-bold">44</span>
          </div>
          <div className="flex justify-between text-emerald-300">
            <span>Status</span>
            <span className="font-bold text-white">Synced to MongoDB</span>
          </div>
        </div>

        <Link href="/">
          <button className="bg-white text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-emerald-100">
            Back to Dashboard
          </button>
        </Link>
      </motion.div>
    </div>
  );
}