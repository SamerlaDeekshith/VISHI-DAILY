'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface AuthCardProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
}

export default function AuthCard({ children, title, subtitle, badge }: AuthCardProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b100d] px-4 py-12">

      {/* Background orbs */}
      <div className="pointer-events-none absolute right-[-5%] top-[-10%] h-96 w-96 rounded-full bg-[#c5f36a]/[.06] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10%] left-[-5%] h-80 w-80 rounded-full bg-[#33704a]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-[#c5f36a]/[.03] blur-2xl" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        {/* Glassmorphism card */}
        <div className="rounded-3xl border border-[#2b382c] bg-[#141b15]/90 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-10">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-8 w-fit mx-auto group">
            <img src="/store-logo.svg" alt="" className="h-10 w-10 rounded-xl bg-[#c5f36a] p-1 object-contain transition-transform group-hover:scale-105" />
            <span className="text-center text-lg font-extrabold leading-tight text-[#d2ff80]">
              VISHI DAILY
            </span>
          </Link>

          {/* Badge */}
          {badge && (
            <div className="flex justify-center mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                {badge}
              </span>
            </div>
          )}

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1.5">{title}</h1>
            {subtitle && <p className="text-sm text-gray-500 leading-relaxed">{subtitle}</p>}
          </div>

          {children}
        </div>

        {/* Bottom decoration */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Protected by Supabase Auth • Your data is safe with us 🔒
        </p>
      </motion.div>
    </div>
  );
}
