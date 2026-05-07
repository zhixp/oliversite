"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  { name: "Jordan K.", text: "Saved over $1,800 on round-trip flights to Tokyo for my family of four. Couldn't believe it was real until the boarding passes came through.", tag: "Flights" },
  { name: "Sarah M.", text: "Booked a beachfront Airbnb in Malibu for a week — paid 40% less than listed. Process took less than 6 hours.", tag: "Airbnb" },
  { name: "Ryan C.", text: "Got front-row NBA playoff tickets at a fraction of the price. My friends still don't believe me. 100% legit.", tag: "Events" },
  { name: "Amanda L.", text: "Honeymoon at a 5-star resort in Cancún. Saved $1,200. Oliver was responsive the entire time — even at midnight.", tag: "Hotels" },
  { name: "Tyler D.", text: "Rented a luxury SUV for a cross-country road trip. Half the retail price and zero friction. Will use again.", tag: "Cars" },
  { name: "Priya N.", text: "I was skeptical, but the pay-after-confirmation model sealed it. Booked three separate trips now. Never going back to retail.", tag: "Repeat" },
];

export default function Testimonials() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="orb h-[300px] w-[300px] bg-primary/[0.04] left-[-80px] top-[40%]" style={{ animationDelay: "-2s" }} />

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 text-center">
          <h2 className="display-heading text-5xl sm:text-6xl md:text-7xl">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted text-base sm:text-lg">Real savings from real people.</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative rounded-2xl border border-white/[0.05] bg-surface p-6 transition-colors hover:border-primary/15"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/[0.06]" />
              <div className="mb-4 flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-white/60">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.04] pt-4">
                <span className="text-sm font-bold">{r.name}</span>
                <span className="rounded-full border border-white/8 bg-white/[0.02] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">{r.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
