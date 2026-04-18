"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Clock from "./Clock";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return; // mobile: skip x-translate
    if (!wordmarkRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current!,
        { xPercent: 6, scale: 0.94 },
        {
          xPercent: -6,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      className="section theme-dark grain relative pt-20 md:pt-32 pb-10 overflow-hidden"
      data-parallax="0.04"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 30%, rgba(181,68,84,0.25), transparent 70%)",
        }}
      />

      <div className="relative container flex flex-col gap-16 md:gap-32">
        {/* Top — contact invite */}
        <div className="grid md:grid-cols-[1fr_1fr] gap-12 md:gap-16 items-start">
          <div className="flex flex-col gap-8 reveal">
            <div className="eyebrow opacity-70">
              <span className="triangle" />
              <span>Let&apos;s talk</span>
            </div>
            <h2 className="heading-l md:heading-xl max-w-[16ch]">
              Tell me about <span className="font-serif-italic">the day</span>
              <br />
              you&apos;re planning.
            </h2>
          </div>

          <div className="flex flex-col gap-8 reveal">
            <p className="para-l opacity-80 max-w-[38ch]">
              I take on a handful of commissions each year — mostly weddings,
              a few editorial stories. Write a note, however short. I read
              every one personally.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@anasali.studio"
                className="dotted-btn w-fit"
              >
                <span className="dot-c2" />
                <span className="dot-c3" />
                <span>hello@anasali.studio →</span>
              </a>
              <a href="tel:+923001234567" className="ghost-btn w-fit">
                <span>+92 300 123 4567</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="flex flex-col gap-10 items-center reveal">
          <div
            ref={wordmarkRef}
            className="w-full"
            style={{ willChange: "transform" }}
          >
            <h3
              className="font-display text-center leading-[0.82] tracking-[-0.04em]"
              style={{
                fontSize: "clamp(2.75rem, 16vw, 18rem)",
                fontWeight: 500,
              }}
            >
              ANAS
              <br />
              <span className="font-serif-italic opacity-90">Ali</span> STUDIO
            </h3>
          </div>
          <p className="para-m opacity-65 max-w-[40ch] text-center">
            Cinematic wedding &amp; portrait photography.
            <br />
            Based in Lahore · travelling wherever the light asks.
          </p>
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-12 border-t pt-12"
          style={{ borderColor: "var(--rule)" }}
        >
          <MetaColumn title="Repertoire" items={["Weddings", "Portraits", "Cinematic"]} />
          <MetaColumn title="Narrative" items={["Indoor", "Outdoor", "Story"]} />
          <MetaColumn
            title="Elsewhere"
            items={[
              { label: "Instagram ↗", href: "https://instagram.com" },
              { label: "Vimeo ↗", href: "https://vimeo.com" },
              { label: "Behance ↗", href: "https://behance.net" },
            ]}
          />
          <MetaColumn
            title="Directory"
            items={[
              { label: "Works", href: "#works" },
              { label: "Services", href: "#services" },
              { label: "Journal", href: "#journal" },
            ]}
          />
          <div className="flex flex-col gap-4">
            <div className="eyebrow opacity-60">
              <span className="rect" />
              <span>Now</span>
            </div>
            <Clock />
          </div>
        </div>

        {/* Bottom line */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 para-xs opacity-60">
          <p>
            © {new Date().getFullYear()} Anas Ali Studio. All frames reserved.
          </p>
          <p className="font-serif-italic">
            Built slowly, in Lahore — for couples who remember.
          </p>
          <a href="#hero" className="underline-link inline-flex items-center gap-2">
            <span>Back to top</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function MetaColumn({
  title,
  items,
}: {
  title: string;
  items: (string | { label: string; href: string })[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="eyebrow opacity-60">
        <span className="triangle" />
        <span>{title}</span>
      </div>
      <ul className="flex flex-col gap-2 para-m opacity-85">
        {items.map((it, i) => {
          if (typeof it === "string") {
            return <li key={i}>{it}</li>;
          }
          return (
            <li key={i}>
              <a href={it.href} className="underline-link">
                {it.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
