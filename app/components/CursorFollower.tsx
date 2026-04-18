"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CursorFollower() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      /mobile|android|iphone|ipad/i.test(navigator.userAgent) ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 768;
    if (isTouch) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const wrap = wrapRef.current;
    const card = cardRef.current;
    const img = imgRef.current;
    const label = labelRef.current;
    if (!wrap || !card || !img || !label) return;

    gsap.set(wrap, { xPercent: -50, yPercent: -50 });
    gsap.set(card, { autoAlpha: 0, scale: 0.7, rotate: -4 });

    const xTo = gsap.quickTo(wrap, "x", {
      duration: 0.55,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(wrap, "y", {
      duration: 0.55,
      ease: "power3.out",
    });

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      xTo(mouseX);
      yTo(mouseY);
    };

    const onEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const src = target.dataset.preview;
      const title = target.dataset.previewLabel || "";
      if (src) img.src = src;
      label.textContent = title;
      gsap.to(card, {
        autoAlpha: 1,
        scale: 1,
        rotate: 0,
        duration: 0.55,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const onLeave = () => {
      gsap.to(card, {
        autoAlpha: 0,
        scale: 0.75,
        rotate: -4,
        duration: 0.4,
        ease: "power3.in",
        overwrite: true,
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    // Initial centering
    xTo(mouseX);
    yTo(mouseY);

    const triggers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-preview]")
    );
    triggers.forEach((t) => {
      t.addEventListener("mouseenter", onEnter);
      t.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      triggers.forEach((t) => {
        t.removeEventListener("mouseenter", onEnter);
        t.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed top-0 left-0 z-[120] pointer-events-none"
      style={{ willChange: "transform" }}
      aria-hidden
    >
      <div
        ref={cardRef}
        className="relative"
        style={{
          width: "260px",
          height: "320px",
          willChange: "transform, opacity",
          boxShadow: "0 30px 80px rgba(10,8,7,0.45)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          alt=""
          className="block w-full h-full object-cover rounded-[2px]"
          src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,8,7,0) 55%, rgba(10,8,7,0.7))",
            borderRadius: "2px",
          }}
        />
        <div
          ref={labelRef}
          className="absolute left-4 bottom-4 right-4 para-xs font-serif-italic"
          style={{ color: "var(--text-light)", letterSpacing: "-0.01em" }}
        />
      </div>
    </div>
  );
}
