"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

const ministries = [
  // wide: a group photo that a tall crop would cut people out of
  { name: "Youth Service", label: "Youth Ministry", images: ["/youth-ministry.webp", "/youth-ministry-2.webp", "/youth-ministry-3.webp"], href: "/ministries#youth", wide: true },
  { name: "Church Choir", label: "Music Ministry", images: ["/choir-ministry-2.webp", "/choir-ministry-3.webp", "/choir-ministry-4.webp", "/choir-ministry.webp"], href: "/ministries#choir" },
  { name: "Good Women", label: "Women's Ministry", images: ["/women-ministry.webp"], href: "/ministries#good-women" },
  { name: "CACMA", label: "Men's Association", images: ["/cacma-ministry.webp"], href: "/ministries#cacma" },
];

export default function MinistryCards() {
  const row = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTick((t) => t + 1), 2500);
    return () => clearInterval(timer);
  }, [paused]);

  // Move on to the next card, or back to the first once the end is reached.
  function showMore() {
    const el = row.current;
    if (!el) return;
    const start = (el.children[0] as HTMLElement).offsetLeft;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const next = ([...el.children] as HTMLElement[]).find((c) => c.offsetLeft - start > el.scrollLeft + 8);
    el.scrollTo({ left: atEnd || !next ? 0 : next.offsetLeft - start });
  }

  return (
    <div className="ministry-scroller">
      <div className="ministry-cards" ref={row}>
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
        {/* <p>Selected photos: SaintFilmz Photography</p> */}
        <div className="ministry-controls">
          <button type="button" className="ministry-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play photo slides" : "Pause photo slides"}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
          <button type="button" className="btn-ghost" onClick={showMore}>
            More Ministry <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
