"use client";

import { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 md:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="text-xl font-bold tracking-tight"
        >
          DAFA.
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-opacity hover:opacity-50"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Let's Talk */}
        <a
          href="#contact"
          className="hidden rounded-full border border-black px-5 py-2 text-sm font-medium transition-all hover:bg-black hover:text-white md:block"
        >
          Let&apos;s Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/10 md:hidden"
        >
          <span
            className={`absolute h-px w-4 bg-black transition-all duration-300 ${
              isOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />

          <span
            className={`absolute h-px w-4 bg-black transition-all duration-300 ${
              isOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-black/10 bg-white transition-all duration-300 md:hidden ${
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-6 py-5">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                className="border-b border-black/5 py-4 text-base font-medium transition-opacity hover:opacity-50"
              >
                {item.label}
              </a>
            ))}

            {/* Mobile Let's Talk */}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-5 inline-flex w-fit rounded-full bg-black px-6 py-3 text-sm font-medium !text-white transition-transform duration-300 hover:scale-105"
            >
              Let&apos;s Talk →
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
