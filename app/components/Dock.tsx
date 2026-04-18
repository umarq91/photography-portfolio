"use client";

import { useEffect, useState } from "react";

export default function Dock() {
  const [visible, setVisible] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate(-50%, ${visible ? "0" : "16px"})`,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        className="flex items-center gap-2 px-2 py-2"
        style={{
          background: "var(--bg-wine)",
          color: "var(--text-light)",
          borderRadius: "999px",
          border: "1px solid rgba(244,239,231,0.18)",
          boxShadow: "0 20px 60px rgba(10,8,7,0.35)",
        }}
      >
        <a
          href="#hero"
          className="flex items-center justify-center"
          aria-label="Home"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "999px",
            background: "rgba(244,239,231,0.1)",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
            <path
              d="M10 29L20 10L30 29M14.2 22H25.8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
          </svg>
        </a>

        <span
          className="hidden sm:block mx-1 h-4 w-[1px]"
          style={{ background: "rgba(244,239,231,0.2)" }}
        />

        <a
          href="#works"
          className="hidden sm:inline-flex items-center gap-2 px-4 h-10 para-xs uppercase tracking-[0.18em]"
          style={{ borderRadius: "999px" }}
        >
          <span className="triangle" />
          <span>Directory</span>
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-4 h-10 para-xs uppercase tracking-[0.18em]"
          style={{
            background: "rgba(244,239,231,0.12)",
            borderRadius: "999px",
          }}
        >
          <span
            className="rect"
            style={{ borderRadius: "50%", background: "currentColor" }}
          />
          <span>Commission</span>
        </a>

        <button
          onClick={() => setSoundOn((s) => !s)}
          aria-label={soundOn ? "Mute" : "Unmute"}
          className="flex items-center justify-center"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "999px",
            background: "rgba(244,239,231,0.1)",
          }}
        >
          {soundOn ? <SoundOn /> : <SoundOff />}
        </button>
      </div>
    </div>
  );
}

function SoundOn() {
  return (
    <svg width="16" height="12" viewBox="0 0 10 7" fill="currentColor" aria-hidden>
      <style>{`
        @keyframes dk1 { 0%,100% { height: 2px; } 50% { height: 7px; } }
        @keyframes dk2 { 0%,100% { height: 5px; } 50% { height: 1px; } }
        @keyframes dk3 { 0%,100% { height: 7px; } 50% { height: 2px; } }
        .dk1 { animation: dk1 1s linear infinite; }
        .dk2 { animation: dk2 0.8s linear infinite; }
        .dk3 { animation: dk3 1.2s linear infinite; }
      `}</style>
      <rect className="dk1" x="0" y="5" width="1" height="2" transform="translate(0.5 7) rotate(180)" />
      <rect className="dk2" x="3" y="2" width="1" height="5" transform="translate(3.5 7) rotate(180)" />
      <rect className="dk3" x="6" y="0" width="1" height="7" transform="translate(6.5 7) rotate(180)" />
      <rect x="9" y="3" width="1" height="4" transform="translate(9.5 7) rotate(180)" />
    </svg>
  );
}

function SoundOff() {
  return (
    <svg width="16" height="12" viewBox="0 0 10 7" fill="currentColor" aria-hidden>
      <rect x="0" y="3" width="1" height="1" />
      <rect x="3" y="3" width="1" height="1" />
      <rect x="6" y="3" width="1" height="1" />
      <rect x="9" y="3" width="1" height="1" />
    </svg>
  );
}
