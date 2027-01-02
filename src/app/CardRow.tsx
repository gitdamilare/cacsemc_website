"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** A sideways row of cards with previous and next arrows. The arrows go away when every card already fits. */
export default function CardRow({ label, className = "", controls, children }: { label: string; className?: string; controls?: ReactNode; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function updateEdge() {
    const { scrollLeft, clientWidth, scrollWidth } = row.current!;
    const start = scrollLeft < 8;
    const end = scrollLeft + clientWidth > scrollWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }

  useEffect(() => {
    const observer = new ResizeObserver(updateEdge);
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, []);

  function slide(direction: 1 | -1) {
    const { children, scrollLeft } = row.current!;
    // One card at a time, so none is skipped on a narrow screen. 5px is the row's padding.
    const stops = Array.from(children, (card) => (card as HTMLElement).offsetLeft - 5);
    const next = direction === 1 ? stops.find((x) => x > scrollLeft + 8) : stops.findLast((x) => x < scrollLeft - 8);
    if (next !== undefined) row.current!.scrollTo({ left: next });
  }

  const allFit = edge.start && edge.end;

  return (
    <div className="ministry-scroller">
      <div className={`ministry-cards ${className}`} ref={row} onScroll={updateEdge}>
        {children}
      </div>
      {(!allFit || controls) && (
        <div className="ministry-foot">
          {/* aria-disabled, not disabled, so keyboard focus is not lost at either end. */}
          {!allFit && (
            <div className="ministry-arrows">
              <button type="button" onClick={() => slide(-1)} aria-label={`Previous ${label}`} aria-disabled={edge.start}>
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => slide(1)} aria-label={`More ${label}`} aria-disabled={edge.end}>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
          {controls}
        </div>
      )}
    </div>
  );
}
