"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const ministries = [
  // wide: a group photo that a tall crop would cut people out of
  { name: "Youth Service", label: "Youth Ministry", images: ["/youth-ministry.webp", "/youth-ministry-2.webp", "/youth-ministry-3.webp"], href: "/ministries#youth", wide: true },
  { name: "Church Choir", label: "Music Ministry", images: ["/choir-ministry-2.webp", "/choir-ministry-3.webp", "/choir-ministry-4.webp", "/choir-ministry.webp"], href: "/ministries#choir" },
  { name: "Good Women", label: "Women's Ministry", images: ["/women-ministry.webp"], href: "/ministries#good-women" },
  { name: "CACMA", label: "Men's Association", images: ["/cacma-ministry.webp"], href: "/ministries#cacma" },
];

export default function MinistryCards() {
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function updateEdge() {
    const { scrollLeft, clientWidth, scrollWidth } = row.current!;
    const start = scrollLeft < 8;
    const end = scrollLeft + clientWidth > scrollWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }

  function slide(direction: 1 | -1) {
    const { children, scrollLeft } = row.current!;
    // One card at a time, so none is skipped on a narrow screen. 5px is the row's padding.
    const stops = Array.from(children, (card) => (card as HTMLElement).offsetLeft - 5);
    const next = direction === 1 ? stops.find((x) => x > scrollLeft + 8) : stops.findLast((x) => x < scrollLeft - 8);
    if (next !== undefined) row.current!.scrollTo({ left: next });
  }

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTick((t) => t + 1), 2500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="ministry-scroller">
      <div className="ministry-cards" ref={row} onScroll={updateEdge}>
        {ministries.map((m, card) => {
          // Each card changes every second tick; neighbours take turns so they never move together.
          const step = Math.floor((tick + (card % 2)) / 2);
          const count = m.images.length;
          return (
          <Link key={m.name} href={m.href} className={`ministry-card${m.wide ? " ministry-card-wide" : ""}`}>
            {m.images.map((src, i) => {
              const place = i === step % count ? "current" : step > 0 && i === (step - 1) % count ? "previous" : "waiting";
              return (
                <span key={src} className="ministry-slide" data-place={place}>
                  <Image src={src} alt="" width={m.wide ? 1200 : 880} height={m.wide ? 960 : 1100} />
                </span>
              );
            })}
            <div className="ministry-caption">
              <h3>{m.name}</h3>
              <p>{m.label}</p>
            </div>
          </Link>
          );
        })}
      </div>
      <div className="ministry-foot">
        {/* aria-disabled, not disabled, so keyboard focus is not lost at either end. */}
        <div className="ministry-arrows">
          <button type="button" onClick={() => slide(-1)} aria-label="Previous ministries" aria-disabled={edge.start}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => slide(1)} aria-label="More ministries" aria-disabled={edge.end}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        {/* <p>Selected photos: SaintFilmz Photography</p> */}
        <div className="ministry-controls">
          <button type="button" className="ministry-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play photo slides" : "Pause photo slides"}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
          <Link href="/ministries" className="btn-ghost">
            View All Ministries <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
