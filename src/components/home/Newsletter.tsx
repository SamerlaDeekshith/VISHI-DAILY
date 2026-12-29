"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle } from "lucide-react";

const NEWSLETTER_BUBBLES = [
  [32, 35, 12, 85], [98, 77, 83, 44], [69, 69, 11, 25], [57, 45, 48, 96],
  [92, 45, 80, 57], [76, 24, 52, 8], [36, 25, 87, 39], [89, 60, 75, 73],
  [87, 63, 84, 3], [40, 31, 8, 68], [56, 49, 45, 59], [53, 77, 2, 3],
  [64, 29, 46, 46], [66, 26, 80, 94], [34, 82, 81, 11], [52, 23, 91, 30],
  [57, 32, 24, 85], [29, 38, 89, 92], [33, 65, 31, 84], [34, 67, 98, 57],
] as const;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[28px] border border-[#2a372a] bg-gradient-to-br from-[#161e17] via-[#121a14] to-[#192218] p-8 text-center shadow-[0_22px_65px_rgba(0,0,0,.25)] sm:p-12"
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          {NEWSLETTER_BUBBLES.map(([width, height, top, left], i) => (
            <div
              key={i}
              className="absolute rounded-full bg-[#c5f36a]"
              style={{
                width,
                height,
                top: `${top}%`,
                left: `${left}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c5f36a]/20 bg-[#c5f36a]/[.08]">
            <Mail className="h-7 w-7 text-[#c5f36a]" />
          </div>
          <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-[#f0f3eb] sm:text-3xl">
            Get Exclusive Deals in Your Inbox
          </h2>
          <p className="mx-auto mb-8 max-w-md text-sm text-[#9ba799] sm:text-base">
            Subscribe to our newsletter and get 15% off your next order, plus weekly deals and new arrivals.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-2"
            >
              <CheckCircle className="w-12 h-12 text-green-200" />
              <p className="text-white font-bold text-lg">You&apos;re in! 🎉</p>
              <p className="text-green-100 text-sm">Check your inbox for your 15% off coupon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-xl border border-[#313e31] bg-[#0e150f] px-4 py-3 text-sm font-medium text-[#edf2e9] placeholder:text-[#849182] focus:outline-none focus:ring-2 focus:ring-[#c5f36a]/20"
                aria-label="Email for newsletter"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#c5f36a] px-6 py-3 font-extrabold text-[#152016] shadow-sm transition-colors hover:bg-[#d2ff80]"
              >
                <Send className="w-4 h-4" /> Subscribe
              </motion.button>
            </form>
          )}

          <p className="mt-4 text-xs text-[#7f8c7d]">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
