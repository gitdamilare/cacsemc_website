"use client";

import { useSyncExternalStore } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import type { Event } from "@/types";

const subscribe = () => () => {};

// Church-local date as YYYY-MM-DD. The day turns at 1 AM so the night vigil stays listed until it ends.
const today = () =>
  new Date(Date.now() - 60 * 60 * 1000).toLocaleDateString("en-CA", { timeZone: "America/Chicago" });

function formatDate(dateStr: string) {
  const d = new Date(`${dateStr}T00:00`); // local midnight, so the day never shifts with the build timezone
  return {
    day: d.toLocaleDateString("en-GB", { day: "numeric" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }),
    year: d.toLocaleDateString("en-GB", { year: "numeric" }),
    full: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}

const categoryColors: Record<string, string> = {
  "Special Service": "var(--gold)",
  Youth: "#5A8C6E",
  Women: "#8C5A7A",
};

export default function UpcomingEvents({ events }: { events: Event[] }) {
  // The static HTML lists every event; the visitor's browser then drops the finished ones.
  const from = useSyncExternalStore(subscribe, today, () => "");
  const upcoming = events.filter((e) => e.date >= from);
  const next = upcoming[0];

  return (
    <>
      {/* ── NEXT EVENT HIGHLIGHT ─────────────────────── */}
      {next && <section className="section-wrap">
        <div className="section-inner">
          <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>Next Event</p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "120px 1fr",
              gap: "1.5px",
              background: "var(--border)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              overflow: "hidden",
            }}
            className="next-event-grid"
          >
            {/* Date block */}
            <div
              style={{
                background: "var(--button)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "2rem 1rem",
                textAlign: "center",
              }}
            >
              <p style={{ fontSize: "3rem", fontFamily: "var(--serif)", fontWeight: 600, color: "var(--on-button)", lineHeight: 1 }}>
                {formatDate(next.date).day}
              </p>
              <p style={{ fontSize: "1rem", fontWeight: 500, color: "var(--on-button)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                {formatDate(next.date).month}
              </p>
              <p style={{ fontSize: "var(--text-meta)", color: "var(--on-button)", marginTop: "0.25rem" }}>
                {formatDate(next.date).year}
              </p>
            </div>

            {/* Details */}
            <div style={{ background: "var(--cream)", padding: "2.5rem" }}>
              <span
                style={{
                  display: "inline-block",
                  fontSize: "var(--text-meta)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  background: "var(--gold-pale)",
                  padding: "0.25rem 0.65rem",
                  borderRadius: 2,
                  marginBottom: "0.75rem",
                  fontWeight: 500,
                }}
              >
                {next.category}
              </span>
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "1.8rem",
                  fontWeight: 500,
                  lineHeight: 1.25,
                  color: "var(--ink)",
                  marginBottom: "0.75rem",
                }}
              >
                {next.title}
              </h2>
              <p style={{ fontSize: "var(--text-label)", color: "var(--ink-muted)", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                {next.description}
              </p>
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "var(--text-meta)", color: "var(--ink-faint)" }}>
                  <Calendar size={13} /> {formatDate(next.date).full}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "var(--text-meta)", color: "var(--ink-faint)" }}>
                  <Clock size={13} /> {next.time}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "var(--text-meta)", color: "var(--ink-faint)" }}>
                  <MapPin size={13} /> {next.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>}

      {/* ── ALL EVENTS ──────────────────────────────── */}
      <section className="section-wrap section-cream">
        <div className="section-inner">
          <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Full Schedule</p>
          <h2 className="section-heading" style={{ marginBottom: "2.5rem" }}>
            Upcoming <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Events</em>
          </h2>
          {!next && <p className="body-text">New events will be announced soon. Please join us for our regular programmes below.</p>}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5px", background: "var(--border)" }}>
            {upcoming.map((event) => {
              const dt = formatDate(event.date);
              return (
                <div
                  key={event.id}
                  style={{
                    background: "var(--warm-white)",
                    padding: "1.75rem 2rem",
                    display: "grid",
                    gridTemplateColumns: "80px 1fr auto",
                    gap: "1.5rem",
                    alignItems: "center",
                  }}
                  className="event-row"
                >
                  {/* Date */}
                  <div style={{ textAlign: "center" }}>
                    <p
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "2rem",
                        fontWeight: 600,
                        color: "var(--gold)",
                        lineHeight: 1,
                      }}
                    >
                      {dt.day}
                    </p>
                    <p
                      style={{
                        fontSize: "var(--text-meta)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--ink-faint)",
                      }}
                    >
                      {dt.month}
                    </p>
                  </div>

                  {/* Info */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.4rem" }}>
                      <span
                        style={{
                          fontSize: "var(--text-meta)",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: categoryColors[event.category] ?? "var(--gold)",
                          fontWeight: 500,
                        }}
                      >
                        {event.category}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.15rem",
                        fontWeight: 500,
                        color: "var(--ink)",
                        marginBottom: "0.35rem",
                      }}
                    >
                      {event.title}
                    </h3>
                    <p style={{ fontSize: "var(--text-label)", color: "var(--ink-muted)", lineHeight: 1.6 }}>
                      {event.description}
                    </p>
                    <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "var(--text-meta)", color: "var(--ink-faint)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                        <Clock size={11} /> {event.time}
                      </span>
                      <span style={{ fontSize: "var(--text-meta)", color: "var(--ink-faint)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                        <MapPin size={11} /> {event.location}
                      </span>
                    </div>
                  </div>

                  {/* Action */}
                  <div style={{ flexShrink: 0 }}>
                    <button className="btn-outline" style={{ padding: "0.5rem 1rem" }}>
                      Learn More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
