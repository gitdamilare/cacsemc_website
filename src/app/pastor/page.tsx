import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { BlogCard, PastorAvatar, ScriptureBanner, NewsletterStrip } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Pastor",
  description:
    "Learn about Dr. Joshua Owoeye, Spiritual Leader of CAC Miracle Centre and former Coordinator of CAC North America: his calling, ministry, education, and teachings.",
};

const highlights = [
  { num: "1958", label: "Called to Ministry" },
  { num: "1971", label: "Ordained" },
  { num: "1984", label: "Sent to America" },
  { num: "80+", label: "Assemblies, from Two" },
];

const focusAreas = [
  "Biblical Teaching & Expository Ministry",
  "Leadership Development & Ministerial Training",
  "Discipleship & Spiritual Growth",
  "Youth & Next Generation Formation",
  "Christian Ethics & Godly Living",
];

const appointments = [
  { year: "1958 – 1969", text: "Church Catechist, Christ Apostolic Church, Nigeria" },
  { year: "1971", text: "Ordained and licensed as a minister" },
  { year: "1984", text: "District Superintendent, United States of America" },
  { year: "1998", text: "Chairman of WDCC" },
  { year: "2009 – 2015", text: "Coordinator, CAC North America, and member of the CAC General Executive Council" },
];

const education = [
  { year: "1971", text: "Christ Apostolic Church Pastoral Training Institute, then in Lagos" },
  { year: "1987", text: "Diploma in Biblical Theology, Moody Bible Institute, Chicago, Illinois" },
  { year: "1989", text: "Bachelor of Science in Church Education, Liberty University, Lynchburg, Virginia" },
  { year: "1992", text: "Master's in Church Administration and Management, Trinity Evangelical Divinity School, Deerfield, Illinois" },
  { year: "1996", text: "Master of Arts in Teaching, National Louis University, Evanston, Illinois" },
  { year: "2002", text: "Doctor of Philosophy in Theology, Shelbourne University, Northern Ireland" },
];

const affiliations = [
  "Member, American Association of Christian Counselors",
  "Member, United States Chaplains Association",
  "Board of Trustees, Christian Association of Nigeria, North America (CANAN)",
];

function DatedList({ items }: { items: { year: string; text: string }[] }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item) => (
        <li key={item.text} style={{ display: "grid", gridTemplateColumns: "6.5rem minmax(0, 1fr)", gap: "1rem", padding: "1rem 0", borderBottom: "1px solid var(--border-soft)", fontSize: "var(--text-label)", lineHeight: 1.6 }}>
          <span style={{ color: "var(--gold)", fontWeight: 500 }}>{item.year}</span>
          <span style={{ color: "var(--ink-muted)" }}>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PastorPage() {
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <>
      {/* ── HERO ────────────────────────────────────── */}
      <div
        style={{
          background: "var(--cream)",
          padding: "6rem 2rem 0",
          paddingTop: "calc(var(--nav-h) + 4rem)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "360px minmax(0, 1fr)",
            gap: "1.5px",
            background: "var(--border)",
          }}
          className="pastor-hero-grid"
        >
          {/* Photo panel */}
          <div
            style={{
              background: "var(--cream)",
              padding: "4rem 2.5rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "1rem",
            }}
          >
            <PastorAvatar size={160} border="4px solid var(--gold-pale)" />
            <div>
              <h1 style={{ fontFamily: "var(--serif)", fontSize: "1.7rem", fontWeight: 500, color: "var(--ink)", marginBottom: "0.3rem" }}>
                Dr. Joshua Owoeye
              </h1>
              <p style={{ fontSize: "var(--text-meta)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 500, marginBottom: "0.25rem" }}>
                Spiritual Leader
              </p>
              <p style={{ fontSize: "var(--text-meta)", color: "var(--ink-faint)" }}>
                CAC Miracle Centre
              </p>
            </div>
            <div style={{ width: "100%", height: 1, background: "var(--border-soft)" }} />
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "var(--text-label)",
                fontStyle: "italic",
                color: "var(--gold)",
                lineHeight: 1.6,
                opacity: 0.85,
              }}
            >
              "Committed to teaching the Scriptures without compromise, living by the truth proclaimed, and serving God faithfully."
            </p>
          </div>

          {/* Stats + intro */}
          <div
            style={{
              background: "var(--warm-white)",
              padding: "clamp(1rem, 5vw, 4rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "2rem",
            }}
          >
            {/* Stats row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "1.5px",
                background: "var(--border)",
              }}
              className="stats-grid"
            >
              {highlights.map((h) => (
                <div key={h.num} style={{ background: "var(--cream)", padding: "1.25rem 1rem", textAlign: "center" }}>
                  <p style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 600, color: "var(--ink)", lineHeight: 1 }}>{h.num}</p>
                  <p style={{ fontSize: "var(--text-meta)", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-faint)", marginTop: "0.25rem" }}>{h.label}</p>
                </div>
              ))}
            </div>

            <p className="body-text">
              Dr. Joshua Owoeye is the Spiritual Leader of CAC Miracle Centre. He has served Christ Apostolic Church since he was called into full-time ministry in 1958, first across Nigeria and, from 1984, in the United States, where he led the work as it grew from two assemblies to over 80.
            </p>
            <p className="body-text">
              He was Coordinator of CAC North America from 2009 until his retirement from active duty in July 2015. He is known as a humble, honest and compassionate leader, a teacher of the Word, and an able administrator.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/teachings" className="btn-ink">Read His Teachings →</Link>
              <Link href="/contact" className="btn-outline">Contact the Church</Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── FULL BIO ────────────────────────────────── */}
      <section className="section-wrap">
        <div className="section-inner">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem" }} className="two-col">
            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Ministry Calling</p>
              <h2 className="section-heading" style={{ marginBottom: "1.5rem" }}>
                A Life Given to{" "}
                <em style={{ fontStyle: "italic", color: "var(--gold)" }}>the Word</em>
              </h2>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                Dr. Owoeye accepted the Lord Jesus Christ and was baptised in 1948. Ten years later, in 1958, he was called into full-time ministry.
              </p>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontWeight: 500, color: "var(--ink)", margin: "2rem 0 0.75rem" }}>Ministry in Nigeria</h3>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                He served as a Church Catechist from 1958 to 1969, then trained at the Christ Apostolic Church Pastoral Training Institute, where he was ordained and licensed in 1971. He ministered in three of Nigeria's four former regions, the Western, Eastern and Midwestern, an area covering about 19 of today's 36 states.
              </p>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                In 1984 he was promoted to District Superintendent and transferred to the United States. Before the move, he spent three months in Israel studying the history, geography and culture of the Holy Land.
              </p>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontWeight: 500, color: "var(--ink)", margin: "2rem 0 0.75rem" }}>Pioneering in America</h3>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                He took up the leadership of CAC in America when it had only two assemblies, first in Washington and then in Chicago, where he was the pioneering pastor of a newly established church.
              </p>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                The early years called for endurance and perseverance, and God was faithful. The work that began with two assemblies has grown to over 80.
              </p>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontWeight: 500, color: "var(--ink)", margin: "2rem 0 0.75rem" }}>Leadership and Legacy</h3>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                He became Chairman of WDCC in 1998 and Coordinator of CAC North America in 2009, and served on the CAC General Executive Council. He established the CAC North America Bible Institute, which trains church workers and candidates for ordination.
              </p>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                He was also instrumental in acquiring the 63-acre CAC Village, now the mission's central headquarters in North America. The purchase closed on 29 May 2014, and Pastor A.O. Akinosun, President of the mission, dedicated the property on 12 July 2014. Dr. Owoeye retired from active duty in July 2015.
              </p>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontWeight: 500, color: "var(--ink)", margin: "2rem 0 0.75rem" }}>Family</h3>
              <p className="body-text" style={{ marginBottom: "1.25rem" }}>
                Dr. Owoeye is married to Lady Evangelist Prophetess Elizabeth M. Owoeye. They were blessed with five children.
              </p>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Appointments</p>
              <h2 className="section-heading" style={{ marginBottom: "1.5rem" }}>
                Years of <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Service</em>
              </h2>
              <DatedList items={appointments} />

              <p className="eyebrow" style={{ margin: "3rem 0 0.75rem" }}>Education</p>
              <h2 className="section-heading" style={{ marginBottom: "1.5rem" }}>
                Study &amp; <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Training</em>
              </h2>
              <DatedList items={education} />

              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.35rem", fontWeight: 500, color: "var(--ink)", margin: "2rem 0 0.75rem" }}>Affiliations</h3>
              {affiliations.map((a) => (
                <p key={a} style={{ fontSize: "var(--text-label)", color: "var(--ink-muted)", lineHeight: 1.6, marginBottom: "0.4rem" }}>{a}</p>
              ))}

              <p className="eyebrow" style={{ margin: "3rem 0 0.75rem" }}>Ministry Focus Areas</p>
              <h2 className="section-heading" style={{ marginBottom: "1.5rem" }}>
                Areas of{" "}
                <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Service</em>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: "2.5rem" }}>
                {focusAreas.map((area, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "1rem 0",
                      borderBottom: i < focusAreas.length - 1 ? "1px solid var(--border-soft)" : "none",
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "var(--gold)",
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: "var(--text-label)", color: "var(--ink-muted)" }}>{area}</span>
                  </div>
                ))}
              </div>

              {/* Expected outcomes */}
              <div
                style={{
                  background: "var(--cream)",
                  borderLeft: "3px solid var(--gold)",
                  padding: "1.5rem 2rem",
                  borderRadius: "0 4px 4px 0",
                }}
              >
                <p style={{ fontSize: "var(--text-meta)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 500, marginBottom: "0.75rem" }}>
                  Ministry Outcomes
                </p>
                {[
                  "Spiritually mature believers",
                  "Biblically grounded leaders",
                  "Churches built on truth, not trends",
                  "Lives transformed by obedience to God's Word",
                  "A generation committed to righteousness",
                ].map((o, i) => (
                  <p key={i} style={{ fontSize: "var(--text-label)", color: "var(--ink-muted)", lineHeight: 1.6, marginBottom: "0.4rem" }}>
                    — {o}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScriptureBanner
        text="Preach the word; be ready in season and out of season; reprove, rebuke, and exhort, with complete patience and teaching."
        reference="2 Timothy 4:2"
      />

      {/* ── RECENT TEACHINGS ────────────────────────── */}
      <section className="section-wrap section-cream">
        <div className="section-inner">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Recent Writings</p>
              <h2 className="section-heading">Latest from Dr. Owoeye</h2>
            </div>
            <Link href="/teachings" className="btn-ghost">View all teachings →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5px", background: "var(--border)" }} className="teachings-grid">
            {recentPosts.map((p) => (
              <BlogCard key={p.slug} post={p} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      <NewsletterStrip />

      <style>{`
        @media (max-width: 1000px) {
          .pastor-hero-grid { grid-template-columns: minmax(0, 1fr) !important; }
          .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .two-col { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .teachings-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
