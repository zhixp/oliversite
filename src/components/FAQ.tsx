"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "How are you able to offer 35-40% discounts?", a: "We leverage exclusive industry partnerships and proprietary booking methods that give us access to significantly reduced rates. These are fully legitimate bookings made directly in your name." },
  { q: "When exactly do I pay?", a: "Only after your booking is confirmed. We send you the verified reservation details first — you inspect them, confirm everything is correct, and then pay. Zero upfront risk." },
  { q: "What payment methods are accepted?", a: "We primarily accept Bitcoin, Ethereum, and other major cryptocurrencies. Crypto is the fastest, most private, and most secure settlement method for our service." },
  { q: "How quickly are bookings confirmed?", a: "Flights and hotels are typically confirmed within 2-12 hours. Event tickets and specialty bookings may take slightly longer depending on availability. You'll receive real-time updates via Telegram." },
  { q: "What happens if a booking falls through?", a: "You receive a full, immediate refund — no questions asked. We stand behind a 100% Money-Back Guarantee on every single transaction." },
  { q: "Which regions do you cover?", a: "We serve customers across the United States, Canada, and Europe. If you have a booking request outside these regions, reach out — we can often accommodate it." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28">
      <div className="orb h-[250px] w-[250px] bg-primary/[0.04] left-[10%] bottom-[20%]" style={{ animationDelay: "-6s" }} />

      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center">
          <h2 className="display-heading text-5xl sm:text-6xl">
            Common <span className="text-primary">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted text-base sm:text-lg">Everything you need to know.</p>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-2xl border border-white/[0.05] bg-surface"
            >
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="flex w-full items-center justify-between px-6 py-5 text-left">
                <span className="pr-4 text-sm font-bold sm:text-base">{faq.q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <p className="border-t border-white/[0.04] px-6 pb-5 pt-4 text-sm leading-relaxed text-muted">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Still have questions?{" "}
          <a href="https://t.me/OliverTheOG" target="_blank" rel="noopener noreferrer" className="font-bold text-primary transition-colors hover:text-white">Ask on Telegram →</a>
        </p>
      </div>
    </section>
  );
}
