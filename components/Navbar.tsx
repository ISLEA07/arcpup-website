"use client";

import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#tokenomics", label: "Tokenomics" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#community", label: "Community" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-pup-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="text-2xl">🐶</span>
          <span className="text-lg font-black tracking-tight">
            Arc<span className="gradient-text">Pup</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#community"
            className="rounded-full bg-gradient-to-r from-pup-pink to-pup-purple px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pup-purple/30 transition hover:opacity-90"
          >
            Buy $ARCPUP
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-white/70 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#community"
            onClick={() => setOpen(false)}
            className="rounded-full bg-gradient-to-r from-pup-pink to-pup-purple px-4 py-2 text-center text-sm font-semibold text-white"
          >
            Buy $ARCPUP
          </a>
        </div>
      )}
    </header>
  );
}
