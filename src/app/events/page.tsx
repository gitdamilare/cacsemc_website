import type { Metadata } from "next";
import { events } from "@/lib/data";
import { NewsletterStrip } from "@/components/ui";
import UpcomingEvents from "./UpcomingEvents";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming events, services, and programmes at CAC Miracle Centre.",
};

export default function EventsPage() {
  return (
    <>
      {/* ── HEADER ──────────────────────────────────── */}
      <div
        style={{
          background: "var(--cream)",
          padding: "6rem 2rem 4rem",
          paddingTop: "calc(var(--nav-h) + 4rem)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>What&apos;s Coming Up</p>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "var(--ink)",
              marginBottom: "0.75rem",
            }}
          >
            Events &{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Programmes</em>
          </h1>
          <p className="body-text" style={{ maxWidth: 480 }}>
            Stay connected with what's happening at CAC Miracle Centre — special services, gatherings, and ministry events.
          </p>
        </div>
      </div>

      <UpcomingEvents events={events} />

      {/* ── RECURRING PROGRAMMES ─────────────────────── */}
      <section className="section-wrap">
        <div className="section-inner">
          <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Weekly & Monthly</p>
          <h2 className="section-heading" style={{ marginBottom: "2.5rem" }}>
            Regular <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Programmes</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5px", background: "var(--border)" }} className="prog-grid">
            {[
              { day: "Sunday", name: "Worship Service", time: "10:00 AM", icon: "☀" },
              { day: "Wednesday", name: "Bible Study", time: "7:00 PM", icon: "📖" },
              { day: "Last Friday Monthly", name: "Men's Night Vigil", time: "11:00 PM – 1:00 AM", icon: "🙏" },
            ].map((p) => (
              <div key={p.day} style={{ background: "var(--cream)", padding: "2.5rem 2rem", textAlign: "center" }}>
                <p style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{p.icon}</p>
                <p style={{ fontSize: "var(--text-meta)", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 500, marginBottom: "0.4rem" }}>{p.day}</p>
                <p style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontWeight: 500, color: "var(--ink)", marginBottom: "0.3rem" }}>{p.name}</p>
                <p style={{ fontSize: "var(--text-label)", color: "var(--ink-faint)", fontFamily: "var(--serif)", fontStyle: "italic" }}>{p.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterStrip />

      <style>{`
        @media (max-width: 900px) {
          .next-event-grid { grid-template-columns: 1fr !important; }
          .event-row { grid-template-columns: 60px 1fr !important; }
          .event-row > *:last-child { display: none; }
          .prog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
