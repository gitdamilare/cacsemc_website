"use client";

import { useEffect, useRef, useState } from "react";

export default function JumpNav({ items }: { items: { id: string; name: string }[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    // Watches a thin band below the sticky bars, so only one ministry is current at a time.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive((id) => (id === e.target.id ? "" : id));
      }),
      { rootMargin: "-30% 0px -69% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  // On narrow screens the list scrolls sideways; keep the current item in view.
  useEffect(() => {
    const el = list.current;
    const link = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && link) el.scrollTo({ left: link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav className="jump-nav" aria-label="Jump to a ministry">
      <ul ref={list}>
        {items.map(({ id, name }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
