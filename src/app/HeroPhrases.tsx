"use client";

import { useSyncExternalStore } from "react";

const words = ["Worship", "Pray", "Grow", "Serve", "Worship"];
const subscribe = () => () => {};

export default function HeroPhrases() {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <span className="hero-phrases" data-animate={hydrated} aria-hidden="true">
      <span className="hero-phrases-track">
        {words.map((word, index) => (
          <em key={index}>{word}</em>
        ))}
      </span>
    </span>
  );
}
