"use client";

import { motion } from "framer-motion";
import { MessageCircle, ClipboardList, BadgeCheck, Wallet, ArrowRight } from "lucide-react";

const STEPS = [
  { icon: MessageCircle, title: "Reach Out", text: "Message @OliverTheOG on Telegram with what you need." },
  { icon: ClipboardList, title: "Share Details", text: "Send your booking link, dates, passenger names — the specifics." },
  { icon: BadgeCheck, title: "We Confirm", text: "Receive verified proof of your confirmed reservation before paying." },
  { icon: Wallet, title: "Pay & Go", text: "Settle 60-65% of retail. The savings are yours to keep." },
];

export default function HowItWorks() {
  return (
    <section id="process" className="relative overflow-hidden py-28">
      <div className="orb h-[400px] w-[400px] bg-accent/[0.04] right-[-100px] top-[30%]" />
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center">
          <h2 className="display-heading text-5xl sm:text-6xl md:text-7xl">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted text-base sm:text-lg">
            Four straightforward steps from enquiry to confirmed booking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative rounded-2xl border border-white/[0.05] bg-surface p-6 transition-colors hover:border-primary/20"
              >
                <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-black text-bg shadow-[0_0_16px_rgba(212,160,255,0.4)]">
                  {i + 1}
                </div>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.02] transition-colors group-hover:border-primary/25">
                  <Icon className="h-7 w-7 text-white/50 transition-colors group-hover:text-primary" />
                </div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                {i < STEPS.length - 1 && (
                  <div className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                    <ArrowRight className="h-5 w-5 text-white/10" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-20 max-w-3xl overflow-hidden rounded-3xl border border-primary/15 p-10 text-center md:p-14 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-accent/[0.02]" />
          <div className="relative z-10">
            <h3 className="flex items-center justify-center gap-3 text-xl font-bold sm:text-2xl">
              <BadgeCheck className="h-7 w-7 text-accent" />
              Zero Risk — Pay After Confirmation
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
              We send you verified proof of your confirmed reservation first. You check it, verify it&apos;s legit and in your name, then you pay. No confirmation means no payment.
            </p>
            <a
              href="https://t.me/OliverTheOG"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-bold text-bg transition-all hover:shadow-[0_0_20px_rgba(212,160,255,0.4)]"
            >
              Message @OliverTheOG
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
