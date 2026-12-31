import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ministries, serviceTimes } from "@/lib/data";
import type { Ministry } from "@/types";
import JumpNav from "./JumpNav";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "The ministries and departments of CAC Miracle Centre: CACMA, Good Women, Youth, Choir, Christian Education, Medical, Outreach, IT & Media, Business Group, Scripture and Welfare.",
};

const fellowships = ministries.filter((m) => m.image);
const departments = ministries.filter((m) => !m.image);
const jumpItems = [...fellowships, ...departments].map(({ id, name }) => ({ id, name }));

function MeetingTime({ service }: { service: Ministry["service"] }) {
  const s = serviceTimes.find((t) => t.name === service);
  if (!s) return null;
  return (
    <p className="ministry-time">
      <strong>{s.name}</strong>
      {s.day}, {s.time}
    </p>
  );
}

function Focus({ items }: { items: Ministry["focus"] }) {
  return (
    <ul className="ministry-focus">
      {items.map((f) => (
        <li key={f.title}>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function MinistriesPage() {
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
          <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Serve With Us</p>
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
            Our <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Ministries</em>
          </h1>
          <p className="body-text" style={{ maxWidth: 480 }}>
            Worship, prayer, teaching and practical care, for every generation.
          </p>
        </div>
      </div>

      <JumpNav items={jumpItems} />

      {fellowships.map((m) => (
        <section key={m.id} id={m.id} className="section-wrap fellowship" aria-labelledby={`${m.id}-title`}>
          <div className="section-inner fellowship-grid">
            <Image src={m.image!.src} alt={m.image!.alt} width={m.image!.width} height={m.image!.height} />
            <div>
              <h2 id={`${m.id}-title`} className="section-heading">{m.name}</h2>
              <p className="fellowship-subtitle">{m.subtitle}</p>
              <p className="body-text">{m.intro}</p>
              <MeetingTime service={m.service} />
              <Focus items={m.focus} />
              {m.leaders && (
                <dl className="ministry-leaders">
                  {m.leaders.map((l) => (
                    <div key={l.role}>
                      <dt>{l.role}</dt>
                      <dd>{l.name}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>
      ))}

      <div className="section-wrap departments">
        <div className="section-inner">
          {departments.map((m) => (
            <section key={m.id} id={m.id} className="department" aria-labelledby={`${m.id}-title`}>
              <div>
                <h2 id={`${m.id}-title`} className="section-heading">{m.name}</h2>
                <p>{m.intro}</p>
                <MeetingTime service={m.service} />
              </div>
              <Focus items={m.focus} />
            </section>
          ))}
        </div>
      </div>

      <section className="section-wrap section-cream ministries-join">
        <h2 className="section-heading">
          Find Your Place to <em>Serve</em>
        </h2>
        <p className="body-text">Speak to us about joining a ministry, or come and meet us on Sunday.</p>
        <div>
          <Link href="/contact" className="btn-gold">Contact Us</Link>
          <Link href="/visit" className="btn-outline">Plan a Visit</Link>
        </div>
      </section>

      <style>{`
        .jump-nav { position: sticky; top: var(--nav-h); z-index: 50; background: var(--warm-white); border-bottom: 1px solid var(--border-soft); }
        .jump-nav ul {
          position: relative; display: flex; justify-content: safe center; max-width: 1264px;
          margin: 0 auto; padding: 0 1rem; list-style: none; overflow-x: auto; scrollbar-width: none;
        }
        .jump-nav a {
          display: flex; align-items: center; height: 52px; padding: 0 0.8rem;
          border-bottom: 2px solid transparent; color: var(--ink-muted); font-size: var(--text-label);
          text-decoration: none; white-space: nowrap; transition: color var(--transition), border-color var(--transition);
        }
        .jump-nav a:hover { color: var(--gold); }
        .jump-nav a[aria-current] { color: var(--gold); border-color: var(--gold); }
        .jump-nav a:focus-visible { outline-offset: -3px; }

        .fellowship, .department { scroll-margin-top: calc(var(--nav-h) + 52px); }
        .fellowship:nth-of-type(even) { background: var(--cream); }
        .fellowship-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(2.5rem, 6vw, 5.5rem); align-items: start; }
        .fellowship-grid > img { position: sticky; top: calc(var(--nav-h) + 52px + 2rem); width: 100%; height: auto; border-radius: 4px; }
        .fellowship:nth-of-type(even) .fellowship-grid { grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); }
        .fellowship:nth-of-type(even) .fellowship-grid > img { order: 1; }
        .fellowship .section-heading { font-size: clamp(2.75rem, 5vw, 4rem); line-height: 1.05; }
        .fellowship-subtitle { margin: 0.25rem 0 1.25rem; font-family: var(--serif); font-size: 1.5rem; font-style: italic; color: var(--gold); }

        .ministry-time { margin-top: 1.25rem; padding-left: 1rem; border-left: 2px solid var(--gold); font-size: var(--text-label); color: var(--ink-muted); }
        .ministry-time strong { display: block; font-weight: 500; color: var(--ink); }

        .ministry-focus { margin: 0; padding: 0; list-style: none; }
        .ministry-focus h3 { font-size: var(--text-label); font-weight: 500; color: var(--ink); }
        .ministry-focus p { margin-top: 0.25rem; font-size: var(--text-label); line-height: 1.6; color: var(--ink-muted); }
        .fellowship .ministry-focus { margin-top: 1.75rem; border-top: 1px solid var(--border); }
        .fellowship .ministry-focus li { padding: 1rem 0; border-bottom: 1px solid var(--border); }

        .ministry-leaders { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 1rem 1.5rem; margin: 1.5rem 0 0; }
        .ministry-leaders dt { font-size: var(--text-meta); color: var(--ink-faint); }
        .ministry-leaders dd { margin: 0; font-size: var(--text-label); font-weight: 500; color: var(--ink); }

        .departments { border-top: 1px solid var(--border); padding-block: 2rem; }
        .department { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 1.75rem clamp(2.5rem, 5vw, 4.5rem); padding: 3.5rem 0; }
        .department + .department { border-top: 1px solid var(--border); }
        .department .section-heading { font-size: clamp(2rem, 3vw, 2.5rem); }
        .department .section-heading + p { margin-top: 0.75rem; font-size: var(--text-label); line-height: 1.7; color: var(--ink-muted); }
        .department .ministry-focus { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.75rem; padding-top: 0.75rem; }

        .ministries-join { text-align: center; }
        .ministries-join p { margin-top: 0.75rem; }
        .ministries-join div { display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; margin-top: 2rem; }

        @media (max-width: 900px) {
          .fellowship-grid, .fellowship:nth-of-type(even) .fellowship-grid { grid-template-columns: minmax(0, 1fr); }
          .fellowship:nth-of-type(even) .fellowship-grid > img { order: 0; }
          .fellowship-grid > img { position: static; }
          .department { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 680px) {
          .department { padding: 2.75rem 0; }
          .department .ministry-focus { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; padding-top: 0; }
        }
      `}</style>
    </>
  );
}
