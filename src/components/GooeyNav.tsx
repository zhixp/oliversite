"use client";

import { useRef, useState, useEffect, useCallback } from "react";

interface NavItem {
  label: string;
  href: string;
}

interface GooeyNavProps {
  items: NavItem[];
  particleCount?: number;
  initialActiveIndex?: number;
  className?: string;
}

export default function GooeyNav({
  items,
  particleCount = 15,
  initialActiveIndex = 0,
  className = "",
}: GooeyNavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);
  const [particles, setParticles] = useState<React.ReactNode[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  const createParticles = useCallback((index: number) => {
    if (!navRef.current) return;
    const li = navRef.current.querySelectorAll("li")[index];
    if (!li) return;
    const rect = li.getBoundingClientRect();
    const navRect = navRef.current.getBoundingClientRect();
    const centerX = rect.left - navRect.left + rect.width / 2;
    const centerY = rect.top - navRect.top + rect.height / 2;

    const newParticles = Array.from({ length: particleCount }, (_, i) => {
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = 30 + Math.random() * 60;
      const size = 4 + Math.random() * 8;
      const endX = Math.cos(angle) * velocity;
      const endY = Math.sin(angle) * velocity;
      const duration = 0.6 + Math.random() * 0.4;

      return (
        <span
          key={`${Date.now()}-${i}`}
          className="gooey-particle"
          style={{
            left: centerX,
            top: centerY,
            width: size,
            height: size,
            "--end-x": `${endX}px`,
            "--end-y": `${endY}px`,
            "--duration": `${duration}s`,
          } as React.CSSProperties}
        />
      );
    });

    setParticles(newParticles);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setParticles([]), 1200);
  }, [particleCount]);

  const handleClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    setActiveIndex(index);
    createParticles(index);
    const href = items[index].href;
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, "_blank");
    }
  };

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  return (
    <div ref={containerRef} className={`gooey-nav-container ${className}`}>
      <nav ref={navRef}>
        <ul>
          {items.map((item, index) => (
            <li
              key={item.label}
              className={index === activeIndex ? "active" : ""}
              onClick={(e) => handleClick(e, index)}
            >
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        {/* Gooey filter layer */}
        <div className="gooey-filter-layer">
          {particles}
        </div>
      </nav>
    </div>
  );
}
