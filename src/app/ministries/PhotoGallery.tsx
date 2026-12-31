"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Ministry } from "@/types";
import styles from "./PhotoGallery.module.css";

export default function PhotoGallery({ name, photos, wide }: { name: string; photos: NonNullable<Ministry["photos"]>; wide?: boolean }) {
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: -1 });
  const [paused, setPaused] = useState(false);
  const many = photos.length > 1;

  useEffect(() => {
    if (!many || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setSlide((s) => ({ current: (s.current + 1) % photos.length, previous: s.current })), 5000);
    return () => clearInterval(timer);
  }, [many, paused, photos.length]);

  // Choosing a photo also stops the slides, so it stays in view.
  function show(i: number) {
    setPaused(true);
    if (i !== current) setSlide({ current: i, previous: current });
  }

  const size = wide ? { width: 1200, height: 960 } : { width: 880, height: 1100 };

  return (
    <div className={styles.gallery} role="group" aria-label={`${name} photos`}>
      <div className={styles.mat}>
        <div className={styles.frame} data-wide={wide}>
          {photos.map((p, i) => (
            <div
              key={p.src}
              className={styles.slide}
              data-place={i === current ? "current" : i === previous ? "previous" : "waiting"}
              aria-hidden={i !== current}
            >
              <Image src={p.src} alt={p.alt} {...size} />
            </div>
          ))}
        </div>
      </div>
      {many && (
        <div className={styles.strip}>
          {photos.map((p, i) => (
            <button key={p.src} type="button" className={styles.thumb} onClick={() => show(i)} aria-label={`Show photo ${i + 1} of ${photos.length}`} aria-current={i === current}>
              <Image src={p.src} alt="" {...size} />
            </button>
          ))}
          <button type="button" className={styles.pause} onClick={() => setPaused(!paused)} aria-label={paused ? "Play photo slides" : "Pause photo slides"}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
