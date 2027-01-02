import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EventFlyers from "./EventFlyers";
import HeroPhrases from "./HeroPhrases";
import MinistryCards from "./MinistryCards";
import PastorPortrait from "./PastorPortrait";
import {
  ScriptureBanner,
  WelcomeStrip,
  ServiceCard,
  BlogCard,
  NewsletterStrip,
  SectionHeader,
} from "@/components/ui";
import { SimpleContactForm } from "@/components/ui/Forms";
import { blogPosts, serviceTimes, beliefs, coreValues, events } from "@/lib/data";
import { churchAddress, mapsUrl, siteUrl } from "@/lib/utils";

// Title and description come from layout.tsx.
const [streetAddress, cityLine] = churchAddress.split("\n");
const [addressLocality, addressRegion] = cityLine.split(", ");

// Service times are in the description because openingHours needs end times we don't have.
const churchJsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: "Christ Apostolic Church Miracle Centre",
  alternateName: "CAC Miracle Centre",
  url: `${siteUrl}/`,
  image: `${siteUrl}/logo.jpg`,
  telephone: "+1-312-667-4791",
  address: { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, addressCountry: "US" },
  hasMap: mapsUrl,
  description: serviceTimes.map((s) => `${s.name}: ${s.day}, ${s.time}.`).join(" "),
};

// Same order as the rotating words in HeroPhrases, so each row lights up with its word.
const heroWays = [
  { word: "Worship", title: "Sunday Worship Service", text: "Spirit-led praise and preaching from the Word.", href: "/visit" },
  { word: "Pray", title: "Prayer Line", text: "Weekdays, 7:00 PM - 8:00 PM, from anywhere.", href: "/#services" },
  { word: "Grow", title: "Read a teaching", text: blogPosts[0].title, href: `/teachings/${blogPosts[0].slug}` },
  { word: "Serve", title: "Evangelism & Outreach", text: "Taking the gospel into our neighbourhood.", href: "/#services" },
];

export default function HomePage() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(churchJsonLd).replace(/</g, "\\u003c") }}
      />
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="home-hero">
        <Image
          className="home-hero-photo"
          src="/sanctuary-hero.webp"
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
          loading="eager"
        />
        <div className="hero-stage">
          <div className="hero-copy">
            <p className="hero-kicker">Christ Apostolic Church · Miracle Centre</p>
            <h1 aria-label="A Place to Worship, Pray, Grow and Serve">
              A Place to
              <HeroPhrases />
            </h1>
            <p className="hero-verse">
              &ldquo;One Fold, One Shepherd&rdquo;
              <cite>John 10:16</cite>
            </p>
            <div className="hero-actions">
              <Link href="/visit" className="btn-gold">Plan Your Visit</Link>
              <Link href="/teachings" className="btn-outline">Explore Teachings</Link>
            </div>
          </div>
          <ul className="hero-ways">
            {heroWays.map((way, i) => (
              <li key={way.word} style={{ "--turn": i } as CSSProperties}>
                <Link href={way.href}>
                  <em>{way.word}</em>
                  <span>
                    <b>{way.title}</b>
                    {way.text}
                  </span>
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Service times */}
        <div
          style={{
            display: "flex", justifyContent: "center",
            borderTop: "1px solid var(--border)", paddingTop: "3rem", flexWrap: "wrap", gap: 0,
          }}
          className="hero-times"
        >
          {[
            { day: "Sunday", name: "Sunday Worship", time: "10:00 AM" },
            { day: "Wednesday", name: "Midweek Bible Study", time: "7:00 PM" },
            //{ day: "Monday - Friday", name: "Daily Prayer Line (Zoom)", time: "7:00 PM - 8:00 PM" },
          ].map((t, i, arr) => (
            <div
              key={t.day}
              style={{
                padding: "0 2.5rem", textAlign: "center",
                borderRight: i < arr.length - 1 ? "1px solid var(--border)" : "none",
              }}
              className="hero-time-item"
            >
              <p style={{ fontSize: "var(--text-meta)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 600, marginBottom: "0.45rem" }}>{t.day}</p>
              <p style={{ fontSize: "1.02rem", color: "var(--ink-muted)", marginBottom: "0.3rem" }}>{t.name}</p>
              <p style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)", lineHeight: 1.1, color: "var(--ink)", fontFamily: "var(--serif)", fontWeight: 600, fontVariantNumeric: "lining-nums" }}>{t.time}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WELCOME STRIP ────────────────────────────── */}
      <WelcomeStrip />

      {/* ── WHO WE ARE ───────────────────────────────── */}
      <section className="section-wrap" id="welcome">
        <div className="section-inner">
          <div className="two-col-layout">
            <div>
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Who We Are</p>
              <h2 className="section-heading" style={{ marginBottom: "1.25rem" }}>
                A Family Rooted<br />in{" "}
                <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Faith & Love</em>
              </h2>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                Christ Apostolic Church (CAC) Miracle Centre is a vibrant, Spirit-filled congregation that believes in the full gospel of Jesus Christ — His power to save, heal, deliver, and transform every life.
              </p>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                We are part of the Christ Apostolic Church, a movement rooted in the Aladura revival of faith — a tradition of fervent prayer, dependence on the Holy Spirit, and unwavering commitment to the Word of God.
              </p>
              <p className="body-text" style={{ marginBottom: "2rem" }}>
                At Miracle Centre, sound biblical doctrine, passionate worship, and genuine community come together. No matter who you are or where you've been, you are welcome here.
              </p>
              <Link href="/pastor" className="btn-ink">
                Meet Our Pastor →
              </Link>
            </div>

            <div>
              {coreValues.map((v, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex", gap: "1.25rem", alignItems: "flex-start",
                    padding: "1.25rem 0",
                    borderBottom: i < coreValues.length - 1 ? "1px solid var(--border-soft)" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 42, height: 42, borderRadius: 3,
                      background: "var(--gold-pale)", border: "1px solid var(--gold-light)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, fontFamily: "var(--serif)", fontStyle: "italic",
                      fontSize: "1.1rem", color: "var(--gold)",
                    }}
                  >
                    {v.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "var(--text-label)", fontWeight: 500, color: "var(--ink)", marginBottom: "0.2rem" }}>{v.title}</h3>
                    <p style={{ fontSize: "var(--text-label)", color: "var(--ink-muted)", lineHeight: 1.65 }}>{v.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SCRIPTURE ────────────────────────────────── */}
      <ScriptureBanner
        text="But seek first the kingdom of God and His righteousness, and all these things will be added to you."
        reference="Matthew 6:33"
      />

      {/* ── UPCOMING EVENTS ──────────────────────────── */}
      <EventFlyers events={events.filter((e) => e.flyer)} />

      {/* ── SERVICES ─────────────────────────────────── */}
      <section className="section-wrap section-cream" id="services">
        <div className="section-inner">
          <SectionHeader
            eyebrow="Gather With Us"
            title={<>Services & <em>Programmes</em></>}
            body="Whether you're joining us for the first time or have been with us for years, there is always a seat for you."
          />
          <div className="gap-grid services-grid">
            {serviceTimes.map((s, i) => (
              <ServiceCard key={i} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BELIEFS ──────────────────────────────────── */}
      <section className="section-wrap" id="beliefs">
        <div className="section-inner">
          <SectionHeader eyebrow="Our Doctrine" title={<>What We <em>Believe</em></>} center />
          <div className="gap-grid beliefs-grid" style={{ marginTop: "3rem" }}>
            {beliefs.map((b, i) => (
              <div key={i} style={{ background: "var(--warm-white)", padding: "2.5rem 1.75rem" }}>
                <p style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", color: "var(--gold)", fontStyle: "italic", opacity: 0.6, marginBottom: "1rem" }}>{b.glyph}</p>
                <h3 className="belief-title">{b.title}</h3>
                <p className="belief-description">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PASTOR PREVIEW ───────────────────────────── */}
      <section className="section-wrap section-cream" id="pastor">
        <div className="section-inner">
          <div className="pastor-grid">
            <div className="pastor-media">
              <PastorPortrait />
            </div>
            <div className="pastor-body">
              <p className="eyebrow">Leadership</p>
              <h2 className="section-heading">
                Our <em>Pastor</em>
              </h2>
              <p className="body-text">Dr. Joshua Owoeye is the Spiritual Leader of CAC Miracle Centre. Called into full-time ministry in 1958 and ordained in 1971, he served Christ Apostolic Church across Nigeria before being transferred to the United States in 1984 as District Superintendent.</p>
              <p className="body-text">He took up the work in North America when it had only two assemblies. By God&apos;s faithfulness, and through years of prayer and perseverance, it has grown to over 80. He served as Coordinator of CAC North America from 2009 until he retired from active duty in July 2015.</p>
              <p className="body-text">A teacher and author with a doctorate in theology, he writes on character, holiness, leadership and church accountability.</p>
              <div className="pastor-links">
                <Link href="/teachings">
                  <span>Read His Teachings<small>Character, holiness and leadership</small></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link href="/pastor">
                  <span>Full Bio<small>His life and ministry</small></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MINISTRIES ───────────────────────────────── */}
      <section className="section-wrap" id="ministries">
        <div className="section-inner ministry-layout">
          <div className="ministry-intro">
            <p className="eyebrow eyebrow-center">Ministries</p>
            <h2 className="section-heading">
              There&apos;s a Place for <em>Everyone</em>
            </h2>
          </div>
          <MinistryCards />
        </div>
      </section>

      {/* ── TEACHINGS PREVIEW ────────────────────────── */}
      <section className="section-wrap section-cream" id="teachings">
        <div className="section-inner">
          <SectionHeader
            eyebrow="From the Pastor's Desk"
            title={<>Recent <em>Teachings</em></>}
            viewAllHref="/teachings"
            viewAllLabel="View all teachings →"
          />
          <div className="gap-grid teachings-grid">
            {featuredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────── */}
      <section id="contact">
        <div className="gap-grid contact-grid">
          {/* Info panel */}
          <div style={{ background: "var(--deep)", padding: "4rem" }} className="contact-info palette-inverse">
            <p className="eyebrow" style={{ marginBottom: "0.6rem", color: "var(--gold)" }}>Find Us</p>
            <h2
              className="section-heading"
              style={{ color: "white", marginBottom: "2rem" }}
            >
              Come & Visit<br />
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Miracle Centre</em>
            </h2>
            {[
              { label: "Address", value: churchAddress },
              { label: "Phone", value: "+1 (312) 667-4791" },
              { label: "Email", value: "info@cacmiraclecentre.org" },
              { label: "Sunday Service", value: "10:00 AM" },
            ].map((d) => (
              <div key={d.label} style={{ marginBottom: "1.5rem" }}>
                <p style={{ fontSize: "var(--text-meta)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--on-deep-muted)", marginBottom: "0.35rem" }}>{d.label}</p>
                <p style={{ fontSize: "1.03rem", color: "var(--on-deep-muted)", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                  {d.label === "Address" ? (
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", color: "var(--gold)", textDecoration: "none" }}>
                      {d.value}
                      <span className="sr-only"> (opens Google Maps in a new tab)</span>
                    </a>
                  ) : d.value}
                </p>
              </div>
            ))}
          </div>

          {/* Form panel */}
          <div style={{ background: "var(--cream)", padding: "4rem" }} className="contact-form">
            <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>Get in Touch</p>
            <SimpleContactForm />
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────── */}
      <NewsletterStrip />

      <style>{`
        .two-col-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: center; }
        .services-grid  { display: grid; grid-template-columns: repeat(3, 1fr); }
        .pastor-grid    { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 5.5rem); align-items: center; }
        .pastor-media   { order: 2; }
        .pastor-body    { display: flex; flex-direction: column; gap: 1.25rem; }
        .pastor-links   { border-top: 1px solid var(--border); }
        .pastor-links a {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1.1rem 0.25rem;
          border-bottom: 1px solid var(--border);
          color: var(--ink);
          font-weight: 500;
          text-decoration: none;
          transition: color var(--transition), padding var(--transition);
        }
        .pastor-links a:hover { color: var(--gold); padding-left: 0.65rem; }
        .pastor-links small { display: block; font-size: var(--text-meta); font-weight: 400; color: var(--ink-muted); }
        @media (prefers-reduced-motion: no-preference) {
          /* Browsers without scroll timelines show the section without the reveal. */
          @supports (animation-timeline: view()) {
            .pastor-media, .pastor-body {
              animation: fadeUp linear both;
              animation-timeline: view();
              animation-range: entry 0px entry 240px;
            }
            .pastor-media { animation-range: entry 80px entry 320px; }
          }
        }
        .ministry-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: clamp(2.5rem, 5vw, 4rem); align-items: center; }
        .ministry-intro  { display: flex; flex-direction: column; align-items: center; gap: 1.25rem; text-align: center; }
        .ministry-intro .section-heading { max-width: 9em; font-size: clamp(2.75rem, 5vw, 4rem); line-height: 1.05; }
        .ministry-scroller { min-width: 0; }
        /* One height, two widths: tall crops, and a wide card for group photos. The padding keeps focus outlines from being clipped. */
        .ministry-cards  {
          --card-h: clamp(290px, 34vw, 430px);
          --card-gap: clamp(0.75rem, 1.5vw, 1.25rem);
          position: relative; display: flex; gap: var(--card-gap);
          padding: 5px; overflow-x: auto;
          scroll-snap-type: x proximity; scroll-padding: 5px; scrollbar-width: none;
        }
        .ministry-card   {
          position: relative; flex: none; overflow: hidden; scroll-snap-align: start;
          width: calc(var(--card-h) * 0.8); max-width: 92%; height: var(--card-h);
          border-radius: 4px; background: var(--deep); text-decoration: none;
        }
        .ministry-card-wide { width: calc(var(--card-h) * 1.25); }
        .ministry-card img { width: 100%; height: 100%; object-fit: cover; }
        .ministry-slide  { position: absolute; inset: 0; }
        .ministry-slide[data-place="waiting"] { transform: translateX(100%); }
        .ministry-slide[data-place="previous"] { transform: translateX(-100%); }
        .ministry-caption {
          position: absolute; inset: auto 0 0; padding: 5.5rem 1.4rem 1.3rem;
          background: linear-gradient(to top, rgba(48,34,24,0.96) 0%, rgba(48,34,24,0.86) 38%, rgba(48,34,24,0) 100%);
        }
        .ministry-card-wide .ministry-caption { padding-top: 3.5rem; }
        .ministry-caption::before { content: ""; display: block; width: 28px; height: 1px; margin-bottom: 0.7rem; background: var(--gold-on-deep); transition: width var(--transition); }
        .ministry-caption h3 { font-family: var(--serif); font-size: clamp(1.5rem, 2.2vw, 1.85rem); font-weight: 500; line-height: 1.15; color: white; }
        .ministry-caption p { margin-top: 0.25rem; font-size: var(--text-meta); color: var(--on-deep-muted); }
        .ministry-card:is(:hover, :focus-visible) .ministry-caption::before { width: 64px; }
        .ministry-foot   { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem 1.5rem; margin-top: 1rem; padding: 0 5px; }
        .ministry-foot p { font-size: var(--text-meta); color: var(--ink-faint); }
        .ministry-controls { margin-left: auto; display: flex; align-items: center; gap: 0.75rem; }
        .ministry-foot :is(button, a) { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 44px; }
        .ministry-pause  { min-width: 44px; border: none; background: none; color: var(--ink-muted); cursor: pointer; }
        .ministry-pause:hover { color: var(--gold); }
        .ministry-arrows { display: flex; gap: 0.5rem; }
        .ministry-arrows button { width: 44px; border: 1px solid var(--control-border); border-radius: 50%; background: none; color: var(--ink); cursor: pointer; }
        .ministry-arrows button:hover { border-color: var(--gold); color: var(--gold); }
        .ministry-arrows button[aria-disabled="true"] { opacity: 0.35; cursor: default; }
        @media (prefers-reduced-motion: reduce) { .ministry-foot .ministry-pause { display: none; } }
        @media (prefers-reduced-motion: no-preference) {
          .ministry-cards { scroll-behavior: smooth; }
          .ministry-slide:not([data-place="waiting"]) { transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1); }
          .ministry-card img { transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
          .ministry-card:is(:hover, :focus-visible) img { transform: scale(1.03); }
        }
        #events      { padding-block: 3rem; }
        .flyer-all   { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; }
        /* Two flyers in view, the rest behind the arrows. They always fit on the screen whole: --flyer-rest is the height of the bar and padding, and 0.53 is about two thirds of their 4:5 shape (0.8), which leaves room for the arrows. */
        .flyer-cards { --flyer-rest: calc(var(--nav-h) + 6rem + 10px); --flyer-max: calc((100% - var(--card-gap)) / 2); justify-content: safe center; }
        .flyer-cards .ministry-card { width: min(max(260px, (100svh - var(--flyer-rest)) * 0.53), var(--flyer-max)); height: auto; }
        .flyer-cards img { display: block; height: auto; }
        .flyer-cards .ministry-caption { position: static; padding: 0.9rem 0.9rem 0.8rem; background: none; }
        .flyer-cards h3 { font-size: 1.16rem; }
        .flyer-cards p  { font-size: calc(var(--text-meta) * 0.85); }
        .flyer-cards .ministry-caption::before { margin-bottom: 0.55rem; }
        /* With a mouse the caption covers the flyer until you point at it. The overlay is solid so the flyer's own text cannot show through. */
        @media (hover: hover) and (pointer: fine) {
          .flyer-cards .ministry-caption {
            position: absolute; padding-top: 2.4rem;
            background: linear-gradient(to top, rgb(48,34,24) calc(100% - 2.4rem), rgba(48,34,24,0));
          }
          .flyer-cards .ministry-card:is(:hover, :focus-visible) .ministry-caption { opacity: 0; }
        }
        @media (prefers-reduced-motion: no-preference) { .flyer-cards .ministry-caption { transition: opacity 0.35s ease; } }
        .teachings-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
        .contact-grid   { display: grid; grid-template-columns: 1fr 1fr; }
        .home-hero {
          --ink: #fffaf1;
          --ink-muted: #f0e6d8;
          --gold: var(--gold-on-deep);
          --border: #ffffff45;
          --control-border: #ffffffa6;
          --focus: var(--gold-on-deep);
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          min-height: 100svh;
          padding-top: var(--nav-h);
          overflow: hidden;
          background: var(--deep);
          color: var(--ink);
          text-align: center;
        }
        .hero-stage {
          position: relative;
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: clamp(2rem, 6vw, 5.5rem);
          width: min(1200px, 100% - 3rem);
          margin-inline: auto;
          padding-block: 2.5rem;
        }
        .hero-copy { justify-self: start; text-align: left; }
        .hero-kicker { font-size: clamp(1rem, 1.6vw, 1.25rem); color: var(--ink-muted); margin-bottom: 1rem; }
        .home-hero h1 {
          font-family: var(--serif);
          font-size: clamp(3.4rem, min(8vw, 15svh), 7.25rem);
          font-weight: 500;
          line-height: 1;
          white-space: nowrap;
        }
        .hero-verse {
          margin: 1rem 0 2.25rem;
          padding-left: 1.25rem;
          border-left: 2px solid var(--gold);
          font-family: var(--serif);
          font-size: clamp(1.3rem, 2vw, 1.6rem);
          font-style: italic;
        }
        .hero-verse cite {
          display: block;
          font-family: var(--sans);
          font-size: var(--text-meta);
          font-style: normal;
          font-weight: 500;
          color: var(--gold);
        }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 1rem; }
        .hero-actions .btn-outline { background: var(--deep); }
        .hero-ways { margin: 0; padding: 0; list-style: none; text-align: left; border-bottom: 1px solid var(--border); }
        .hero-ways li { position: relative; border-top: 1px solid var(--border); }
        .hero-ways li::before {
          content: "";
          position: absolute;
          inset: -1px 0 auto;
          height: 2px;
          background: var(--gold);
          transform: scaleX(0);
          transform-origin: left;
        }
        .hero-ways a {
          display: grid;
          grid-template-columns: 8.5rem 1fr auto;
          align-items: center;
          gap: 1rem;
          padding: 1.15rem 0;
          color: var(--ink-muted);
          font-size: var(--text-label);
          line-height: 1.45;
          text-decoration: none;
        }
        .hero-ways em { font-family: var(--serif); font-size: clamp(1.9rem, 3vw, 2.5rem); line-height: 1.1; color: var(--ink); }
        .hero-ways b { display: block; font-weight: 500; color: var(--ink); }
        .hero-ways svg { color: var(--gold); transition: transform var(--transition); }
        .hero-ways a:hover svg { transform: translateX(4px); }
        .hero-ways a:hover b { text-decoration: underline; text-underline-offset: 4px; }
        @media (prefers-reduced-motion: no-preference) {
          /* Starts with the headline animation, one 2.5s turn per row. */
          .home-hero:has(.hero-phrases[data-animate="true"]) .hero-ways em {
            animation: hero-way-word 10s calc(var(--turn) * 2.5s - 10s) infinite;
          }
          .home-hero:has(.hero-phrases[data-animate="true"]) .hero-ways li::before {
            animation: hero-way-line 10s calc(var(--turn) * 2.5s - 10s) linear infinite;
          }
        }
        @keyframes hero-way-word {
          0%, 20% { color: var(--gold); }
          25%, 95% { color: var(--ink); }
          100% { color: var(--gold); }
        }
        @keyframes hero-way-line {
          0% { transform: scaleX(0); }
          21% { transform: scaleX(1); opacity: 1; }
          25%, 100% { transform: scaleX(1); opacity: 0; }
        }
        .hero-times { position: relative; width: min(796px, 100% - 3rem); margin: 0 auto 3rem; }
        .hero-phrases {
          display: block;
          width: max-content;
          height: 1.16em;
          margin-left: -0.1em;
          padding-inline: 0.1em;
          overflow: hidden;
          color: var(--gold);
        }
        .hero-phrases-track {
          display: flex;
          flex-direction: column;
          gap: 0.16em;
        }
        .hero-phrases em {
          font-style: italic;
          line-height: 1.16;
        }
        @media (prefers-reduced-motion: no-preference) {
          .hero-phrases[data-animate="true"] .hero-phrases-track {
            animation: hero-word-roll 10s cubic-bezier(.7, 0, .3, 1) infinite;
          }
        }
        @keyframes hero-word-roll {
          0%, 20% { transform: translateY(0); }
          25%, 45% { transform: translateY(-1.32em); }
          50%, 70% { transform: translateY(-2.64em); }
          75%, 95% { transform: translateY(-3.96em); }
          100% { transform: translateY(-5.28em); }
        }
        .home-hero-photo {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.45;
          z-index: -1;
          pointer-events: none;
        }
        /* Soft shade behind the text only, so the rest of the photo stays bright. Check text contrast before lowering 0.6. */
        .hero-copy, .hero-ways { position: relative; }
        :is(.hero-copy, .hero-ways, .hero-times)::before {
          content: "";
          position: absolute;
          inset: -1.5rem -2rem;
          z-index: -1;
          background: rgba(48,34,24,0.6);
          filter: blur(16px);
          pointer-events: none;
        }
        @media (max-width: 900px) {
          .pastor-grid    { grid-template-columns: 1fr; }
          .pastor-media   { order: 0; }
          .ministry-layout { grid-template-columns: minmax(0, 1fr); }
          .two-col-layout { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .services-grid  { grid-template-columns: 1fr !important; }
          .teachings-grid { grid-template-columns: 1fr !important; }
          .contact-grid   { grid-template-columns: 1fr !important; }
          .contact-info   { padding: 3rem 2rem !important; }
          .contact-form   { padding: 3rem 2rem !important; }
        }
        @media (max-width: 680px) {
          .hero-stage { grid-template-columns: minmax(0, 1fr); }
          .hero-ways { border-bottom: none; }
          .hero-ways a { grid-template-columns: 6.2rem 1fr auto; gap: 0.75rem; }
          .hero-times { flex-direction: column; gap: 1.5rem !important; }
          .hero-time-item { border-right: none !important; border-bottom: 1px solid var(--border); padding: 0 0 1.5rem !important; }
          .ministry-cards { --card-h: 250px; }
          .ministry-caption { padding: 3.5rem 1.1rem 1rem; }
          #events { padding-inline: 1rem; }
          .flyer-cards { --flyer-max: 80%; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
