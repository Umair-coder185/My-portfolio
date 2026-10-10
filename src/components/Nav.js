
"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Expertise", href: "/#expertise" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-inner shell" aria-label="Main navigation">
        <Link
          href="/"
          className="brand"
          aria-label="Umair Tufail homepage"
          onClick={() => setMenuOpen(false)}
        >
          umair<span>.</span>
          <span className="brand-suffix">dev</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>

        <div
          id="main-menu"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <a
            className="nav-cta"
            href="https://www.linkedin.com/in/umair-nextjs-dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            Let's Talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
