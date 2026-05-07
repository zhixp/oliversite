import { Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-primary/[0.06] bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 font-[var(--font-display)] text-lg text-primary">R</span>
              <span className="text-xl font-extrabold tracking-tight">Raphael<span className="text-primary">Club</span></span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Premium travel and lifestyle deals at 35-40% below retail. Serving the US, Canada &amp; Europe.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/30">Navigate</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              {[["Services", "#services"], ["Process", "#process"], ["Partner Programme", "#earn"], ["FAQ", "#faq"]].map(([label, href]) => (
                <li key={label}><a href={href} className="transition-colors hover:text-primary">{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/30">Contact</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <a href="https://t.me/Raphael_Club_vouches" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-primary">
                  <Send className="h-3.5 w-3.5" /> Vouches Channel
                </a>
              </li>
              <li>
                <a href="https://t.me/OliverTheOG" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-primary">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  @OliverTheOG
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.04] pt-8 text-xs text-muted md:flex-row">
          <span>&copy; {new Date().getFullYear()} Raphael Club. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
