"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState({ h: "--", m: "--", s: "--" });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat([], {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      const parts = fmt.formatToParts(now);
      const get = (t: string) =>
        parts.find((p) => p.type === t)?.value ?? "00";
      setTime({ h: get("hour"), m: get("minute"), s: get("second") });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-start gap-1">
      <div
        className="para-xs inline-flex items-center gap-1.5 px-1.5 py-0.5"
        style={{ border: "1px solid var(--rule)" }}
      >
        <span>{time.h}</span>:<span>{time.m}</span>:<span>{time.s}</span>
      </div>
      <div className="para-xs leading-tight" style={{ opacity: 0.7 }}>
        PKT<br />LHE
      </div>
    </div>
  );
}
