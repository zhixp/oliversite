"use client";

import { motion } from "framer-motion";
import { Send, ArrowDown, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden pt-20">
      {/* Floating orbs — purple palette */}
      <div className="orb h-[500px] w-[500px] bg-primary/[0.1] left-[5%] top-[15%]" />
      <div className="orb h-[350px] w-[350px] bg-accent/[0.07] right-[10%] top-[10%]" style={{ animationDelay: "-4s" }} />
      <div className="orb h-[250px] w-[250px] bg-fuchsia-600/[0.06] left-[40%] bottom-[5%]" style={{ animationDelay: "-7s" }} />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--color-bg)_75%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/[0.06] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.25em] text-primary"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Trusted by 500+ Travellers
        </motion.div>

        {/* Display heading — Bebas Neue uppercase */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="display-heading text-6xl sm:text-7xl md:text-8xl lg:text-[9rem]"
        >
          Luxury Travel
          <br />
          <span className="bg-gradient-to-r from-primary via-primary-bright to-accent bg-clip-text text-transparent">
            Without The Markup
          </span>
        </motion.h1>

        {/* Subhead — Inter, clean */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mx-auto mt-6 max-w-md text-base font-medium leading-relaxed text-muted sm:text-lg"
        >
          Flights, hotels, Airbnb, concerts, car rentals — all at
          35&#8209;40% below retail. US, Canada &amp; Europe.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="https://t.me/Raphael_Club_vouches"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-bold transition-all hover:scale-105 active:scale-95 sm:text-lg"
          >
            <Send className="h-5 w-5" />
            Join Telegram Channel
          </a>
          <a
            href="#process"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-7 py-4 text-base font-semibold text-white/70 transition-colors hover:bg-white/[0.07] hover:text-white sm:text-lg"
          >
            See How It Works
            <ArrowDown className="h-5 w-5" />
          </a>
        </motion.div>

        {/* Trust */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold text-muted sm:text-sm"
        >
          {["100% Money-Back Guarantee", "Pay Only After Confirmation", "24/7 Telegram Support"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
