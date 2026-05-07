"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, Gift, Sparkles } from "lucide-react";

const EXAMPLES = [
  { label: "Friend books a beach villa", value: "$2,400", earn: "$240" },
  { label: "Colleague books flights", value: "$1,800", earn: "$180" },
  { label: "Follower grabs VIP tickets", value: "$600", earn: "$60" },
];

export default function ReferralProgram() {
  return (
    <section id="earn" className="relative overflow-hidden py-28">
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="orb h-[350px] w-[350px] bg-accent/[0.05] right-[-80px] bottom-[20%]" style={{ animationDelay: "-3s" }} />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 lg:flex-row">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:w-1/2">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
            <Sparkles className="h-3.5 w-3.5" /> Partner Programme
          </div>
          <h2 className="display-heading text-5xl leading-tight sm:text-6xl md:text-7xl">
            Earn <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">10%</span> On Every Referral
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Share Raphael Club with your network and earn a 10% commission on every booking they complete. No caps, no delays.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { icon: Users, text: "Share your referral link or code" },
              { icon: TrendingUp, text: "They save 35-40% on their booking" },
              { icon: Gift, text: "You pocket 10% — paid instantly" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08]">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <span className="text-sm font-medium sm:text-base">{item.text}</span>
              </div>
            ))}
          </div>
          <a href="https://t.me/OliverTheOG" target="_blank" rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-bold text-bg shadow-[0_0_24px_rgba(125,249,204,0.25)] transition-transform hover:scale-105 active:scale-95">
            Become a Partner
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="w-full lg:w-1/2">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.05] bg-surface p-8 sm:p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] to-transparent pointer-events-none" />
            <h3 className="relative mb-8 text-center display-heading text-2xl sm:text-3xl">Earnings Snapshot</h3>
            <div className="relative space-y-3">
              {EXAMPLES.map((ex) => (
                <div key={ex.label} className="flex items-center justify-between rounded-2xl border border-white/[0.04] bg-white/[0.02] p-4">
                  <div>
                    <div className="text-xs font-medium text-muted">{ex.label}</div>
                    <div className="mt-0.5 text-sm font-bold sm:text-base">{ex.value} value</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-accent">You earn</div>
                    <div className="display-heading text-2xl text-primary sm:text-3xl">{ex.earn}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative mt-8 flex items-center justify-between border-t border-white/[0.05] pt-6">
              <span className="text-sm font-medium text-muted">Monthly potential</span>
              <span className="display-heading bg-gradient-to-r from-primary to-accent bg-clip-text text-3xl text-transparent sm:text-4xl">$480+</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
