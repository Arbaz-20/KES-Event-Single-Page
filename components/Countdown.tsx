"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export default function Countdown({ startsAt, endsAt }: { startsAt: string; endsAt: string }) {
  const start = new Date(startsAt).getTime();
  const end = new Date(endsAt).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now !== null && now >= end) {
    return <p className="countdown-status">Thank you for making Samrat 2027 a grand success!</p>;
  }
  if (now !== null && now >= start) {
    return (
      <p className="countdown-status">
        <span className="live-dot" aria-hidden /> The championship is LIVE now!
      </p>
    );
  }

  const p = now === null ? null : diff(start);
  const cells: [keyof Parts, string][] = [
    ["days", "Days"],
    ["hours", "Hours"],
    ["minutes", "Mins"],
    ["seconds", "Secs"],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the championship">
      {cells.map(([key, label]) => {
        const value = p ? String(p[key]).padStart(2, "0") : "--";
        return (
          <div className="countdown-cell" key={key}>
            <span className="countdown-value" key={value}>
              {value}
            </span>
            <span className="countdown-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
