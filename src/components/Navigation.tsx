"use client";

import { useState, useEffect } from "react";
import { Send } from "lucide-react";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Earn", href: "#earn" },
  { label: "FAQ", href: "#faq" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (i: number, href: string) => {
    setActive(i);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 font-[var(--font-display)] text-lg text-primary transition-all group-hover:bg-primary group-hover:text-bg group-hover:shadow-[0_0_20px_rgba(212,160,255,0.4)]">
            R
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Raphael<span className="text-primary">Club</span>
          </span>
        </a>

        {/* Pill Nav — desktop */}
        <nav className="pill-nav hidden md:flex">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={i === active ? "active" : ""}
              onClick={(e) => { e.preventDefault(); handleClick(i, item.href); }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://t.me/Raphael_Club_vouches"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-bg transition-all hover:shadow-[0_0_24px_rgba(212,160,255,0.4)] hover:scale-105"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Join Telegram</span>
          <span className="sm:hidden">Telegram</span>
        </a>
      </div>
    </header>
  );
}
