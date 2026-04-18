"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Slide = {
  tag: string;
  title: React.ReactNode;
  blurb: string;
  price: string;
  includes: string[];
  img: string;
};

const slides: Slide[] = [
  {
    tag: "For Couples",
    title: (
      <>
        The <span className="font-serif-italic">full wedding</span>
        <br />
        film &amp; photo chapter.
      </>
    ),
    blurb:
      "Two to three days on the ground with you — from mehndi to rukhsati. One photographer, one filmmaker, one story told at the pace it deserves.",
    price: "from PKR 8.5 lac",
    includes: [
      "Pre-wedding consult + location scout",
      "Two-day coverage · photo + film",
      "Editorial gallery · 600+ images",
      "Cinematic short film · 4–6 min",
    ],
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=80",
  },
  {
    tag: "For Brands",
    title: (
      <>
        Editorial portraits &amp;<br />
        <span className="font-serif-italic">campaign</span> imagery.
      </>
    ),
    blurb:
      "Considered, frame-by-frame direction for designers, magazines and studios. Shot on location or in a controlled set — always with the hand of a wedding photographer.",
    price: "day rate · on request",
    includes: [
      "Creative direction + moodboard",
      "Full day on set with crew",
      "Retouched hero edits · 20+",
      "Usage rights tailored per brief",
    ],
    img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1600&q=80",
  },
  {
    tag: "For Keepsakes",
    title: (
      <>
        Intimate portrait
        <br />
        <span className="font-serif-italic">sittings</span>.
      </>
    ),
    blurb:
      "A slow afternoon in the studio or at home. For engagements, newborns, families — or just because the light today will never come back.",
    price: "from PKR 95,000",
    includes: [
      "90-minute session",
      "Wardrobe + styling notes",
      "30 hand-finished frames",
      "Optional archival prints",
    ],
    img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return; // mobile: no horizontal scrub
    if (!root.current || !track.current) return;

    const ctx = gsap.context(() => {
      const trackEl = track.current!;
      const rootEl = root.current!;

      const getDistance = () =>
        Math.max(0, trackEl.scrollWidth - window.innerWidth);

      gsap.to(trackEl, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: rootEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
            if (counterRef.current) {
              const idx = Math.min(
                slides.length - 1,
                Math.floor(self.progress * slides.length + 0.0001)
              );
              counterRef.current.textContent = `0${idx + 1} / 0${slides.length}`;
            }
          },
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Mobile: stacked vertical cards */}
      <section
        id="services"
        className="md:hidden section theme-wine py-20"
        style={{ overflow: "visible" }}
      >
        <div className="container flex flex-col gap-14">
          <div className="flex items-end justify-between gap-6">
            <div className="flex flex-col gap-1 para-m opacity-85">
              <span className="font-serif-italic text-lg">Services</span>
              <span className="para-xs opacity-70">Commissions 2026</span>
            </div>
            <div className="eyebrow opacity-80">
              <span className="triangle" />
              <span>0{slides.length} chapters</span>
            </div>
          </div>

          {slides.map((s, i) => (
            <div
              key={s.tag}
              className="flex flex-col gap-6 reveal"
              style={{
                borderTop: "1px solid var(--rule)",
                paddingTop: "2rem",
              }}
            >
              <div className="flex items-center justify-between para-xs opacity-70">
                <span>No. 0{i + 1}</span>
                <span className="font-serif-italic">{s.tag}</span>
              </div>

              <div
                className="relative overflow-hidden rounded-[2px]"
                style={{ aspectRatio: "4/5" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt=""
                  className="reveal-img block w-full h-full object-cover"
                  style={{ filter: "saturate(0.9) contrast(1.05)" }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(107,27,39,0) 60%, rgba(107,27,39,0.55))",
                  }}
                />
              </div>

              <h3 className="heading-l">{s.title}</h3>
              <p className="para-l opacity-85">{s.blurb}</p>

              <div className="flex items-center gap-3">
                <span className="para-xs opacity-70">Investment</span>
                <span
                  className="h-[1px] flex-1"
                  style={{ background: "currentColor", opacity: 0.25 }}
                />
                <span className="para-m font-serif-italic">{s.price}</span>
              </div>

              <ul className="flex flex-col gap-2.5 para-m">
                {s.includes.map((it, j) => (
                  <li key={j} className="flex items-start gap-3 opacity-90">
                    <span
                      className="mt-[0.55em] shrink-0"
                      style={{
                        width: "6px",
                        height: "6px",
                        background: "currentColor",
                        display: "inline-block",
                      }}
                    />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className="dotted-btn w-fit">
                <span className="dot-c2" />
                <span className="dot-c3" />
                <span>Commission →</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Desktop: horizontal pinned scroller */}
      <section
        id="services-desktop"
        ref={root}
        className="hidden md:block section theme-wine relative"
        style={{
          height: `${slides.length * 100}vh`,
          overflow: "visible",
        }}
      >
        <div
          className="sticky top-0 left-0 w-full overflow-hidden"
          style={{ height: "100vh" }}
        >
          <div className="absolute top-0 inset-x-0 z-10 container py-6 flex items-center justify-between para-m opacity-80">
            <div className="flex items-center gap-3">
              <span className="font-serif-italic">Services</span>
              <span>—</span>
              <span>Commissions 2026</span>
            </div>
            <div className="flex items-center gap-3">
              <span ref={counterRef}>01 / 0{slides.length}</span>
              <span className="triangle" />
            </div>
          </div>

          <div
            ref={track}
            className="absolute inset-0 flex"
            style={{ width: "max-content", willChange: "transform" }}
          >
            {slides.map((s, i) => (
              <div
                key={s.tag}
                className="service-slide flex items-center"
                style={{
                  width: "100vw",
                  height: "100vh",
                  padding: "0 6vw",
                }}
              >
                <div className="grid grid-cols-[1.05fr_1fr] gap-16 items-center w-full">
                  <div
                    className="relative overflow-hidden rounded-[2px]"
                    style={{ aspectRatio: "4/5", maxHeight: "80vh" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.img}
                      alt=""
                      className="service-img block w-full h-full object-cover"
                      style={{ filter: "saturate(0.9) contrast(1.05)" }}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(107,27,39,0) 55%, rgba(107,27,39,0.55))",
                      }}
                    />
                    <div className="absolute left-5 bottom-5 right-5 flex items-end justify-between para-xs opacity-85">
                      <span>No. 0{i + 1}</span>
                      <span className="font-serif-italic">{s.tag}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6 max-w-xl">
                    <div className="eyebrow opacity-80">
                      <span className="triangle" />
                      <span>{s.tag}</span>
                    </div>
                    <h3 className="heading-l">{s.title}</h3>
                    <p className="para-l opacity-85">{s.blurb}</p>
                    <div className="flex items-center gap-4">
                      <span className="para-xs opacity-70">Investment</span>
                      <span
                        className="h-[1px] flex-1"
                        style={{ background: "currentColor", opacity: 0.25 }}
                      />
                      <span className="para-m font-serif-italic">{s.price}</span>
                    </div>
                    <ul className="flex flex-col gap-2.5 para-m">
                      {s.includes.map((it, j) => (
                        <li key={j} className="flex items-start gap-3 opacity-90">
                          <span
                            className="mt-[0.55em] shrink-0"
                            style={{
                              width: "7px",
                              height: "7px",
                              background: "currentColor",
                              display: "inline-block",
                            }}
                          />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <a href="#contact" className="dotted-btn w-fit">
                        <span className="dot-c2" />
                        <span className="dot-c3" />
                        <span>Commission →</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-0 inset-x-0 z-10 container pb-6 flex items-center gap-4 para-xs opacity-80">
            <span>Scroll</span>
            <div
              className="relative h-[1px] flex-1"
              style={{ background: "rgba(244,239,231,0.25)" }}
            >
              <div
                ref={progressRef}
                className="absolute inset-y-0 left-0 right-0 origin-left"
                style={{
                  background: "var(--text-light)",
                  transform: "scaleX(0)",
                }}
              />
            </div>
            <span className="font-serif-italic">Horizontal chapter</span>
          </div>
        </div>
      </section>
    </>
  );
}
