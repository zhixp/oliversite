"use client";

import { motion } from "framer-motion";
import TiltedCard from "./TiltedCard";

const SERVICES = [
  { image: "/flights.png", title: "Flights", desc: "Domestic & international. All major airlines.", caption: "35-40% OFF", discount: "Save $400–$2,000+" },
  { image: "/hotels.png", title: "Hotels & Airbnb", desc: "Luxury rooms & unique stays worldwide.", caption: "Premium Stays", discount: "Save $300–$1,500+" },
  { image: "/events.png", title: "Concerts & Sports", desc: "Ticketmaster, VIP passes, front-row seats.", caption: "Live Events", discount: "Save $100–$800+" },
  { image: "/food.png", title: "Food Delivery", desc: "GrubHub, UberEats, DoorDash orders.", caption: "Food Orders", discount: "Save 35-40%" },
  { image: "/cars.png", title: "Car Rentals", desc: "Avis, Budget, Enterprise — any destination.", caption: "Premium Cars", discount: "Save $200–$600+" },
  { image: "/cruise.png", title: "Cruises & Parks", desc: "Theme parks, sightseeing, cruise lines.", caption: "Adventures", discount: "Save $500–$3,000+" },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="orb h-[350px] w-[350px] bg-primary/[0.05] -left-[100px] top-[20%]" />
      <div className="orb h-[250px] w-[250px] bg-accent/[0.04] right-0 bottom-[10%]" style={{ animationDelay: "-4s" }} />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="display-heading text-5xl sm:text-6xl md:text-7xl">
            What We <span className="text-primary">Offer</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-muted sm:text-lg">
            Premium bookings across every category — each with real, verifiable savings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <TiltedCard
                imageSrc={s.image}
                altText={s.title}
                captionText={s.caption}
                containerHeight="320px"
                containerWidth="100%"
                imageHeight="320px"
                imageWidth="100%"
                scaleOnHover={1.05}
                rotateAmplitude={12}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <div className="text-white">
                    <span className="inline-block rounded-full bg-primary/20 border border-primary/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary mb-2">
                      {s.discount}
                    </span>
                    <h3 className="display-heading text-3xl">{s.title}</h3>
                    <p className="text-sm text-white/50 mt-1 font-medium">{s.desc}</p>
                  </div>
                }
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="text-sm text-muted mr-2">Also available:</span>
          {["Movies", "Rail & Bus", "Bill Payments", "Golf Bookings", "Custom Orders"].map((s) => (
            <span key={s} className="rounded-full border border-white/8 bg-white/[0.02] px-4 py-2 text-xs font-semibold text-white/50 transition-colors hover:border-primary/30 hover:text-primary">
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
