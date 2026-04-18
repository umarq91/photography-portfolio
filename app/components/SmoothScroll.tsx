"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll() {
  useEffect(() => {
    const isTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      /mobile|android|iphone|ipad/i.test(navigator.userAgent);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !isTouch,
      touchMultiplier: 1.4,
      wheelMultiplier: 1,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Section-level parallax: animates the --parallax CSS variable
      gsap.utils
        .toArray<HTMLElement>("[data-parallax]")
        .forEach((el) => {
          const speed = parseFloat(el.dataset.parallax || "0.1");
          const distance = 240 * speed;
          gsap.fromTo(
            el,
            { "--parallax": `${distance}px` },
            {
              "--parallax": `${-distance}px`,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        });

      // Reveal batch with stagger
      gsap.set(".reveal", { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        onEnter: (els) =>
          gsap.to(els, {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: "auto",
          }),
        once: true,
      });

      // Mask-word reveal for headlines with .split-lines
      gsap.utils
        .toArray<HTMLElement>(".split-lines")
        .forEach((el) => {
          const lines = el.querySelectorAll<HTMLElement>(".line > span");
          if (!lines.length) return;
          gsap.set(lines, { yPercent: 110 });
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () =>
              gsap.to(lines, {
                yPercent: 0,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.08,
              }),
          });
        });

      // Image clip-reveal: images with .reveal-img unveil from the center on enter
      gsap.utils.toArray<HTMLElement>(".reveal-img").forEach((el) => {
        gsap.set(el, { clipPath: "inset(14% 14% 14% 14%)" });
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () =>
            gsap.to(el, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.4,
              ease: "expo.out",
            }),
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return null;
}
