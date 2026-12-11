"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#performance", label: "Performance" },
  { href: "#expertise", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link href="#top" className="wordmark" aria-label="Lalman home" onClick={() => setOpen(false)}>
          LALMAN<span>.</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>

        <a className="header-cta" href={siteConfig.email ? `mailto:${siteConfig.email}` : "#contact"}>
          {siteConfig.email ? "Email me" : "Contact"} <ArrowUpRight size={15} strokeWidth={1.7} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
          <a href={siteConfig.email ? `mailto:${siteConfig.email}` : "#contact"} onClick={() => setOpen(false)}>
            {siteConfig.email ? "Email me" : "Contact"} <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
