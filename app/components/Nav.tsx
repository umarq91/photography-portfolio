"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const links = [
    { label: "Works", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "Journal", href: "#journal" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 inset-x-0 z-[80] transition-all duration-500"
        style={{
          background: scrolled
            ? "linear-gradient(180deg, rgba(10,8,7,0.7), rgba(10,8,7,0))"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="container flex items-center justify-between py-5 md:py-6">
          <a
            href="#"
            className="flex items-center gap-3 text-text-light"
            aria-label="Anas Ali — home"
          >
            <MonogramMark />
            <span className="hidden sm:block leading-none">
              <span className="block text-[11px] tracking-[0.18em] opacity-60 uppercase">
                Photography
              </span>
              <span className="block text-[15px] tracking-tight">
                Anas<span className="font-serif-italic opacity-80"> Ali</span>
              </span>
            </span>
          </a>

          <button
            onClick={() => setOpen(true)}
            className="ghost-btn"
            style={{
              borderColor: "rgba(244,239,231,0.22)",
              color: "var(--text-light)",
              background: "rgba(10,8,7,0.4)",
            }}
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-[3px]">
              <span
                className="block w-4 h-[1px]"
                style={{ background: "currentColor" }}
              />
              <span
                className="block w-4 h-[1px]"
                style={{ background: "currentColor" }}
              />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {/* Menu overlay */}
      <div
        className={`fixed inset-0 z-[95] transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0"
          style={{ background: "rgba(10,8,7,0.92)", backdropFilter: "blur(20px)" }}
        />
        <div className="relative h-full container flex flex-col justify-between pt-8 pb-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-text-light">
              <MonogramMark />
              <span className="text-sm tracking-tight">
                Anas<span className="font-serif-italic opacity-80"> Ali</span>
              </span>
            </div>
            <button
              className="ghost-btn text-text-light"
              style={{ borderColor: "rgba(244,239,231,0.3)" }}
              onClick={() => setOpen(false)}
            >
              <span className="inline-block rotate-45 text-lg leading-none">+</span>
              <span>Close</span>
            </button>
          </div>

          <div className="grid gap-10 md:grid-cols-3 md:gap-16 my-auto pt-12 text-text-light">
            <div>
              <div className="eyebrow mb-6" style={{ opacity: 0.5 }}>
                <span className="triangle" />
                <span>Repertoire</span>
              </div>
              <ul className="flex flex-col gap-4">
                {links.slice(0, 3).map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="heading-xl underline-link"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="eyebrow mb-6" style={{ opacity: 0.5 }}>
                <span className="rect" style={{ borderRadius: "50%" }} />
                <span>Narrative</span>
              </div>
              <ul className="flex flex-col gap-4">
                {links.slice(3).map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="heading-xl underline-link"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="eyebrow mb-6" style={{ opacity: 0.5 }}>
                <span className="rect" />
                <span>Liaison</span>
              </div>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="heading-xl underline-link"
                  >
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@anasali.com"
                    className="heading-xl underline-link"
                  >
                    Email ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 text-text-light">
            <p className="para-m max-w-md opacity-70">
              Crafting cinematic wedding and editorial portraits, on location
              and in studio, since 2018.
            </p>
            <p className="para-xs opacity-50">
              © {new Date().getFullYear()} Anas Ali Studio. All frames reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function MonogramMark() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />
      <path
        d="M10 29L20 10L30 29M14.2 22H25.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
