"use client";
import { useState, useEffect } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "oklch(0.10 0.020 255 / 0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-[family-name:var(--font-manrope)] font-extrabold text-xl leading-none tracking-tight"
          style={{ color: "var(--bone)" }}
          aria-label="ASWAD Care Services — home"
        >
          ASWAD<span style={{ color: "var(--steel)" }}>.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium transition-opacity duration-200 hover:opacity-50"
              style={{ color: "var(--bone-muted)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:9057811180"
            className="px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:opacity-85 active:scale-[0.97]"
            style={{
              background: "var(--steel)",
              color: "var(--bone)",
              borderRadius: "4px",
            }}
          >
            Free Estimate
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          style={{ color: "var(--bone)" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t px-6 py-6 flex flex-col gap-5"
          style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-lg font-medium"
              style={{ color: "var(--bone)" }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:9057811180"
            className="mt-2 px-5 py-3.5 text-center text-sm font-semibold"
            style={{ background: "var(--steel)", color: "var(--bone)", borderRadius: "4px" }}
            onClick={() => setOpen(false)}
          >
            905-781-1180 — Free Estimate
          </a>
        </div>
      )}
    </header>
  );
}
