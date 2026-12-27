"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import styles from "./PastorPortrait.module.css";

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;

  const target = event.currentTarget;
  const bounds = target.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  target.style.setProperty("--x", `${x * 100}%`);
  target.style.setProperty("--y", `${y * 100}%`);
  target.style.setProperty("--pitch", `${(0.5 - y) * 7}deg`);
  target.style.setProperty("--yaw", `${(x - 0.5) * 7}deg`);
  target.dataset.tilting = "true";
}

function reset(event: PointerEvent<HTMLDivElement>) {
  delete event.currentTarget.dataset.tilting;
}

export default function PastorPortrait() {
  return (
    <div className={styles.surface} onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className={styles.frame}>
        <Image src="/pastor-owoeye-cutout.webp" alt="Dr. Joshua Owoeye" width={600} height={750} />
        <div className={styles.tag}>
          <p>Dr. Joshua Owoeye</p>
          <span>Spiritual Leader, CAC Miracle Centre</span>
        </div>
      </div>
    </div>
  );
}
