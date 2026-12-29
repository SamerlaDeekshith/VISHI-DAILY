"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Tag } from "lucide-react";

const offers = [
  { title: "A little more dairy", desc: "Buy 2, get 1 free on selected Vijaya dairy favourites.", badge: "BUY 2 GET 1", bg: "from-[#426f78] to-[#294d56]", href: "/category/vijaya-milk-products", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80" },
  { title: "Snack happy", desc: "Stock up on chips, namkeen and all your munch-time picks.", badge: "25% OFF", bg: "from-[#b76c45] to-[#854b3a]", href: "/category/snacks", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&q=80" },
  { title: "The everyday basket", desc: "Rice, dal, atta and more at prices that make sense.", badge: "GREAT VALUE", bg: "from-[#64804d] to-[#38583d]", href: "/category/groceries", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80" },
  { title: "Sip into savings", desc: "Cool drinks and refreshments for every kind of day.", badge: "UP TO 20% OFF", bg: "from-[#658497] to-[#3d586b]", href: "/category/cool-drinks", img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&q=80" },
];

export default function OffersBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-7 sm:mb-9">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#9cba70]">A good day to save</p>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#f0f3eb] sm:text-3xl">Good things on offer</h2>
        <p className="mt-1.5 text-sm text-[#929d90]">A few more reasons to fill your basket.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((offer, index) => (
          <motion.div key={offer.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} whileHover={{ y: -4 }}>
            <Link href={offer.href} className={`group relative block min-h-56 overflow-hidden rounded-[24px] bg-gradient-to-br ${offer.bg} p-5 shadow-[0_12px_28px_rgba(40,54,35,.1)] transition-shadow hover:shadow-[0_18px_36px_rgba(40,54,35,.16)]`}>
              <img src={offer.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-overlay transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/5" />
              <div className="relative z-10 flex h-full min-h-48 flex-col items-start">
                <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm"><Tag className="h-3 w-3" /> {offer.badge}</span>
                <h3 className="text-lg font-extrabold leading-tight text-white">{offer.title}</h3>
                <p className="mt-2 max-w-[15rem] text-xs leading-5 text-white/80">{offer.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-bold text-white">Explore offer <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
