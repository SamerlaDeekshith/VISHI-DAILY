"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { getDealProducts } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

function useCountdown(targetSeconds: number) {
  const [timeLeft, setTimeLeft] = useState(targetSeconds);
  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft((seconds) => (seconds > 0 ? seconds - 1 : 0)), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return [Math.floor(timeLeft / 3600), Math.floor((timeLeft % 3600) / 60), timeLeft % 60]
    .map((value) => value.toString().padStart(2, "0"));
}

export default function TodaysDeals() {
  const deals = getDealProducts();
  const [hours, minutes, seconds] = useCountdown(8 * 3600 + 42 * 60 + 18);

  return (
    <section className="mx-auto max-w-7xl rounded-[28px] border border-[#33352b] bg-gradient-to-br from-[#191a15] via-[#171b15] to-[#121a14] px-4 py-9 shadow-[0_18px_50px_rgba(0,0,0,.22)] sm:px-6 lg:px-8 lg:py-11" id="deals">
      <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#c5f36a]">A little something extra</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#f0f3eb] sm:text-3xl">Today&apos;s good finds</h2>
          <p className="mt-1.5 text-sm text-[#9aa497]">Lovely prices on things you already love.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-full border border-[#c5f36a]/20 bg-[#c5f36a]/[.08] px-3.5 py-2 text-sm font-mono font-bold text-[#d2ff80]"><Clock className="h-4 w-4" /><span>{hours}:{minutes}:{seconds}</span></div>
          <Link href="/category/groceries" className="flex items-center gap-1 text-sm font-bold text-[#c5f36a] hover:underline">See all <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
        {deals.map((product, index) => <motion.div key={product.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}><ProductCard product={product} /></motion.div>)}
      </div>
    </section>
  );
}
