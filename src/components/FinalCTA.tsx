"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] border border-primary/12 p-10 text-center sm:p-14 md:p-16"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-60 -translate-x-1/2 rounded-full bg-primary/12 blur-[60px]" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-32 w-32 rounded-full bg-accent/8 blur-[50px]" />
          <div className="absolute inset-0 dot-grid opacity-20" />

          <h2 className="relative display-heading text-4xl sm:text-5xl md:text-6xl">
            Ready To Save 35&#8209;40%?
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-sm text-muted sm:text-base">
            Join our Telegram channel for the latest deals, or message @OliverTheOG directly to start your first booking today.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="https://t.me/Raphael_Club_vouches" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-bg transition-all hover:shadow-[0_0_24px_rgba(212,160,255,0.4)] hover:scale-105 active:scale-95">
              <Send className="h-5 w-5" /> Join Telegram Channel
            </a>
            <a href="https://t.me/OliverTheOG" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/12 px-7 py-3.5 text-base font-semibold text-white/70 transition-colors hover:bg-white/[0.05]">
              Message @OliverTheOG
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
