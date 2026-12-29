"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { ArrowRight } from "lucide-react";

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16" id="categories">
      <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#9cba70]">A little bit of everything</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#f0f3eb] sm:text-3xl">Shop by category</h2>
          <p className="mt-1.5 text-sm text-[#929d90]">Everyday essentials, all in one happy place.</p>
        </div>
        <Link href="/category/groceries" className="mb-1 hidden items-center gap-1.5 text-sm font-bold text-[#c5f36a] transition hover:gap-2.5 sm:flex">
          Browse all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
          >
            <Link
              href={`/category/${cat.slug}`}
              className="group flex min-h-40 flex-col items-center justify-center gap-3 rounded-[22px] border border-[#29352a] bg-[#131a14] p-4 shadow-[0_7px_22px_rgba(0,0,0,.15)] transition-all duration-200 hover:-translate-y-1 hover:border-[#c5f36a]/40 hover:bg-[#182119] hover:shadow-[0_18px_36px_rgba(0,0,0,.28)] sm:min-h-44"
            >
              <div
                className={`flex h-[68px] w-[68px] items-center justify-center rounded-[21px] bg-gradient-to-br ${cat.color} text-3xl shadow-[inset_0_1px_0_rgba(255,255,255,.7)] transition-transform duration-200 group-hover:scale-105`}
              >
                {cat.icon}
              </div>
              <div className="text-center">
                <p className="text-xs font-bold leading-snug text-[#e1e8dc] transition-colors group-hover:text-[#c5f36a]">
                  {cat.name}
                </p>
                <p className="mt-1 text-[10px] font-medium text-[#879386]">{cat.productCount}+ items</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
