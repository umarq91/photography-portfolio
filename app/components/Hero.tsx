"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import Clock from "./Clock";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from(".hero-headline .line > span", {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
      })
        .from(
          ".hero-quicknav > div",
          { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.06 },
          "-=1"
        )
        .from(
          ".hero-sub",
          { y: 30, autoAlpha: 0, duration: 1 },
          "-=0.9"
        )
        .from(
          ".hero-bottom > *",
          { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
          "-=0.7"
        )
        .from(
          ".hero-portrait",
          { scale: 1.25, autoAlpha: 0, duration: 1.6, ease: "expo.out" },
          0
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={root}
      className="section theme-dark grain relative min-h-[100dvh] flex flex-col"
      data-parallax="0.05"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 55%, rgba(181,68,84,0.22), transparent 60%), linear-gradient(180deg, rgba(10,8,7,0) 40%, rgba(10,8,7,0.85) 100%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          transform: "translate3d(0, calc(var(--parallax, 0px) * 0.3), 0)",
          willChange: "transform",
        }}
      >
        <div
          className="hero-portrait absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[56%] w-[80vw] h-[58vh] md:w-[55vw] md:h-[70vh] rounded-[1rem]"
          style={{
            background:
              "url(https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80) center/cover",
            filter: "saturate(0.9) contrast(1.1) brightness(0.78)",
            mixBlendMode: "luminosity",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[56%] w-[80vw] h-[58vh] md:w-[55vw] md:h-[70vh] rounded-[1rem] mix-blend-overlay"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(181,68,84,0.65), transparent 55%)",
          }}
        />
      </div>

      <div className="relative container flex flex-col flex-1 pt-20 md:pt-32 pb-8 md:pb-10">
        {/* Quick nav row (desktop only) */}
        <div className="hero-quicknav hidden md:grid md:grid-cols-[1fr_1fr_1fr_auto_auto] gap-6 md:gap-10">
          <div className="hidden md:flex items-start gap-3 opacity-90">
            <HeroColumn
              icon={<span className="triangle" />}
              title="Repertoire"
              items={["Weddings", "Portraits", "Cinematic"]}
            />
          </div>
          <div className="hidden md:flex items-start gap-3 opacity-90">
            <HeroColumn
              icon={
                <span
                  className="rect"
                  style={{ borderRadius: "50%" }}
                />
              }
              title="Narrative"
              items={["Indoor", "Outdoor", "Story"]}
            />
          </div>
          <div className="hidden md:flex items-start gap-3 opacity-90">
            <HeroColumn
              icon={<span className="rect" />}
              title="Liaison"
              items={["For Couples", "For Brands"]}
            />
          </div>
          <div className="hidden md:block">
            <Clock />
          </div>
          <div className="hidden md:flex items-center gap-2 justify-self-end self-start">
            <span className="para-xs opacity-70">Discover</span>
            <ScrollTick />
          </div>
        </div>

        {/* Mobile: simple top row */}
        <div className="flex md:hidden items-start justify-between gap-4">
          <p className="para-xs opacity-70 max-w-[16ch] leading-relaxed">
            Wedding · Portrait · Cinematic Photographer
          </p>
          <Clock />
        </div>

        {/* Center headline */}
        <div className="relative mt-auto flex flex-col items-center">
          <HeadingFrame>
            <h1 className="heading-display hero-headline text-center">
              <Line>Anas Ali.</Line>
              <Line>
                <span className="font-serif-italic opacity-95">Cinematic</span>{" "}
                wedding &amp;
              </Line>
              <Line>portrait photography.</Line>
            </h1>
          </HeadingFrame>

          <p className="hero-sub font-serif-italic opacity-80 mt-6 md:mt-8 text-center text-base md:text-2xl">
            2018 — Forever
          </p>
        </div>

        {/* Bottom row */}
        <div className="hero-bottom mt-auto pt-8 md:pt-16 flex items-end justify-between gap-4">
          <a href="#contact" className="dotted-btn">
            <span className="dot-c2" />
            <span className="dot-c3" />
            <span>Get in touch →</span>
          </a>
          <div className="hidden md:flex items-center gap-2">
            <span className="para-xs opacity-65">Sound</span>
            <Equalizer />
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="line"
      style={{
        display: "block",
        overflow: "hidden",
        paddingBottom: "0.05em",
      }}
    >
      <span style={{ display: "inline-block", willChange: "transform" }}>
        {children}
      </span>
    </span>
  );
}

function HeroColumn({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 para-m opacity-90">
        {icon}
        <span>{title}</span>
      </div>
      <ul className="flex flex-col gap-1.5 text-[0.95rem]">
        {items.map((i) => (
          <li key={i}>
            <a href="#works" className="underline-link opacity-80">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HeadingFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-block reveal">
      <span
        className="rect-icon rect-tl"
        style={{ width: "10px", height: "10px", background: "currentColor" }}
      />
      <span
        className="rect-icon rect-tr"
        style={{ width: "10px", height: "10px", background: "currentColor" }}
      />
      <span
        className="rect-icon rect-bl"
        style={{ width: "10px", height: "10px", background: "currentColor" }}
      />
      <span
        className="rect-icon rect-br"
        style={{ width: "10px", height: "10px", background: "currentColor" }}
      />
      {children}
    </div>
  );
}

function ScrollTick() {
  return (
    <div
      style={{
        position: "relative",
        width: "1px",
        height: "2.5rem",
        background: "var(--rule)",
        overflow: "hidden",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          transform: "translateX(-50%)",
          width: "10px",
          height: "1rem",
          background: "var(--text-light)",
          animation: "tick 2.4s cubic-bezier(0.7,0.05,0.13,1) infinite",
        }}
      />
      <style jsx>{`
        @keyframes tick {
          0% { transform: translate(-50%, -120%); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translate(-50%, 420%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function Equalizer() {
  return (
    <svg width="20" height="14" viewBox="0 0 10 7" fill="currentColor" aria-hidden>
      <style>{`
        @keyframes b1 { 0%,100% { height: 2px; } 50% { height: 7px; } }
        @keyframes b2 { 0%,100% { height: 5px; } 40% { height: 1px; } 80% { height: 7px; } }
        @keyframes b3 { 0%,100% { height: 7px; } 50% { height: 0; } }
        @keyframes b4 { 0%,100% { height: 2px; } 50% { height: 7px; } }
        .b1 { animation: b1 1.2s linear infinite; }
        .b2 { animation: b2 0.8s linear infinite; }
        .b3 { animation: b3 1s linear infinite; }
        .b4 { animation: b4 0.7s linear infinite; }
      `}</style>
      <rect className="b1" x="0" y="5" width="1" height="2" transform="translate(0.5 6) rotate(180)" />
      <rect className="b2" x="3" y="2" width="1" height="5" transform="translate(3.5 4.5) rotate(180)" />
      <rect className="b3" x="6" y="0" width="1" height="7" transform="translate(6.5 3.5) rotate(180)" />
      <rect className="b4" x="9" y="3" width="1" height="4" transform="translate(9.5 5) rotate(180)" />
    </svg>
  );
}
