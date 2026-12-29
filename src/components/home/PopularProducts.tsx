"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getPopularProducts } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

export default function PopularProducts() {
  const products = getPopularProducts();
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#9cba70]">The neighbourhood favourites</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#f0f3eb] sm:text-3xl">Popular right now</h2>
          <p className="mt-1.5 text-sm text-[#929d90]">The good stuff everyone keeps coming back for.</p>
        </div>
        <Link href="/category/groceries" className="mb-1 hidden items-center gap-1 text-sm font-bold text-[#c5f36a] hover:underline sm:flex">
          See all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {products.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
