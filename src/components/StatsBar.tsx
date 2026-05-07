"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 2000, suffix: "+", label: "Bookings Made" },
  { value: 50, suffix: "+", label: "Destinations" },
  { value: 99.8, suffix: "%", label: "Satisfaction" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(interval); }
      else { setCount(Math.floor(current)); }
    }, 1500 / steps);
    return () => clearInterval(interval);
  }, [isInView, target]);

  return <span ref={ref}>{target % 1 !== 0 ? count.toFixed(1) : count}{suffix}</span>;
}

export default function StatsBar() {
  return (
    <section className="relative border-y border-primary/[0.06] bg-surface/40 py-14">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 px-6 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="display-heading text-4xl text-primary md:text-5xl">
              <Counter target={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
