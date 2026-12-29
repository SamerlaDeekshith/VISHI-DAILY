"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    eyebrow: "GOOD FOOD, GOOD MOOD",
    headline: "A fresher kind of\neveryday shopping.",
    copy: "Your neighbourhood favourites, picked with care and brought right to your door.",
    cta: "Shop groceries",
    href: "/category/groceries",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=85",
    imageAlt: "Fresh seasonal produce at a market",
  },
  {
    eyebrow: "FRESH FROM THE FARM",
    headline: "A little goodness\nin every glass.",
    copy: "Milk, curd, paneer and more for all the little moments around your table.",
    cta: "Explore dairy",
    href: "/category/vijaya-milk-products",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1200&q=85",
    imageAlt: "Fresh milk and dairy products",
  },
  {
    eyebrow: "A GOOD DEAL IS ALWAYS IN SEASON",
    headline: "Little treats.\nLovely prices.",
    copy: "Discover something delicious and save a little on the things you love.",
    cta: "See today’s offers",
    href: "/#deals",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=1200&q=85",
    imageAlt: "A colourful assortment of snacks",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const prev = useCallback(() => setCurrent((value) => (value + slides.length - 1) % slides.length), []);
  const next = useCallback(() => setCurrent((value) => (value + 1) % slides.length), []);

  useEffect(() => {
    const timer = window.setInterval(next, 6500);
    return () => window.clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8" aria-label="Featured offers">
      <div className="relative isolate min-h-[440px] overflow-hidden rounded-[28px] border border-[#2b372b] bg-[#111912] shadow-[0_25px_75px_rgba(0,0,0,.35)] sm:min-h-[500px] lg:min-h-[490px]">
        <div className="pointer-events-none absolute -left-20 -top-28 h-80 w-80 rounded-full border border-[#c5f36a]/10" />
        <div className="pointer-events-none absolute -left-10 -top-16 h-60 w-60 rounded-full border border-[#c5f36a]/10" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 lg:left-[43%]">
              <img src={slide.image} alt={slide.imageAlt} className="h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#111912] via-[#111912]/80 to-transparent lg:from-[#111912] lg:via-[#111912]/25" />
              <div className="absolute inset-0 bg-[#09100b]/20" />
            </div>
            <div className="relative z-10 flex min-h-[440px] items-center px-7 py-12 sm:min-h-[500px] sm:px-12 lg:min-h-[490px] lg:w-[58%] lg:px-16">
              <div className="max-w-xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c5f36a]/20 bg-[#c5f36a]/[.08] px-3.5 py-2 text-[10px] font-bold tracking-[.16em] text-[#d2ff80] shadow-sm backdrop-blur-sm sm:text-[11px]">
                  <Sparkles className="h-3.5 w-3.5 text-[#c5f36a]" /> {slide.eyebrow}
                </div>
                <h1 className="whitespace-pre-line text-[2.55rem] font-extrabold leading-[1.06] tracking-[-.055em] text-[#f1f4ed] sm:text-6xl lg:text-[4.1rem]">
                  {slide.headline}
                </h1>
                <p className="mt-5 max-w-md text-sm leading-7 text-[#aab7a8] sm:text-base">{slide.copy}</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href={slide.href} className="group inline-flex items-center gap-3 rounded-full bg-[#c5f36a] px-6 py-3.5 text-sm font-extrabold text-[#172016] shadow-[0_10px_30px_rgba(197,243,106,.16)] transition hover:-translate-y-0.5 hover:bg-[#d2ff80]">
                    {slide.cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a5b1a4]"><BadgeCheck className="h-4 w-4 text-[#c5f36a]" /> Picked fresh, every day</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2 sm:bottom-7 sm:right-8">
          <div className="mr-2 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b100d]/75 px-3 py-2 backdrop-blur-sm">
            {slides.map((item, index) => <button key={item.eyebrow} onClick={() => setCurrent(index)} aria-label={`Show slide ${index + 1}`} className={`h-1.5 rounded-full transition-all ${current === index ? "w-7 bg-[#c5f36a]" : "w-1.5 bg-white/30"}`} />)}
          </div>
          <button onClick={prev} aria-label="Previous offer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-[#111912]/85 text-[#d9e5d5] shadow-sm backdrop-blur-sm transition hover:border-[#c5f36a]/40 hover:text-[#c5f36a]"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={next} aria-label="Next offer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-[#111912]/85 text-[#d9e5d5] shadow-sm backdrop-blur-sm transition hover:border-[#c5f36a]/40 hover:text-[#c5f36a]"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}
