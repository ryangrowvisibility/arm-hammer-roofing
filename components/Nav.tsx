"use client";

import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "shadow-md"
          : ""
      }`}
      style={{
        backgroundColor: scrolled
          ? "oklch(0.99 0.003 240 / 0.97)"
          : "oklch(0.99 0.003 240)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled
          ? "1px solid oklch(0.90 0.008 240)"
          : "1px solid transparent",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2"
          aria-label="Arm & Hammer Roofing home"
        >
          <HammerLogo />
          <span
            style={{
              fontFamily: "'Red Hat Display', sans-serif",
              fontWeight: 800,
              fontSize: "1.1rem",
              color: "oklch(0.14 0.05 245)",
              lineHeight: 1,
            }}
          >
            Arm &amp; Hammer{" "}
            <span style={{ color: "oklch(0.38 0.18 250)" }}>Roofing</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {[
            ["Services", "#services"],
            ["About", "#about"],
            ["Reviews", "#reviews"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold transition-colors duration-150"
              style={{
                color: "oklch(0.45 0.04 245)",
                fontFamily: "'Red Hat Text', sans-serif",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.14 0.05 245)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.45 0.04 245)")
              }
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+15596671634"
            className="btn-press px-5 py-2.5 rounded-full text-sm font-bold text-white flex items-center gap-2"
            style={{
              backgroundColor: "oklch(0.38 0.18 250)",
              fontFamily: "'Red Hat Text', sans-serif",
            }}
            aria-label="Call Arm & Hammer Roofing"
          >
            <PhoneIcon size={13} />
            (559) 667-1634
          </a>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          style={{ color: "oklch(0.14 0.05 245)" }}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            backgroundColor: "oklch(0.97 0.006 240)",
            borderColor: "oklch(0.90 0.008 240)",
          }}
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {[
              ["Services", "#services"],
              ["About", "#about"],
              ["Reviews", "#reviews"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold"
                style={{
                  color: "oklch(0.35 0.05 245)",
                  fontFamily: "'Red Hat Text', sans-serif",
                }}
              >
                {label}
              </a>
            ))}
            <a
              href="tel:+15596671634"
              className="btn-press px-5 py-3 rounded-full text-sm font-bold text-white text-center"
              style={{ backgroundColor: "oklch(0.38 0.18 250)" }}
            >
              (559) 667-1634
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function HammerLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2" y="14" width="14" height="6" rx="1.5"
        fill="oklch(0.38 0.18 250)"
      />
      <rect
        x="13" y="4" width="5" height="12" rx="1"
        transform="rotate(-40 13 4)"
        fill="oklch(0.68 0.14 82)"
        opacity="0.9"
      />
      <line
        x1="9" y1="14" x2="16" y2="7"
        stroke="oklch(0.14 0.05 245)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.1 2.18 2 2 0 012.06 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
