"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Event } from "@/types";
import { useUpcomingEvents } from "./events/useUpcomingEvents";

export default function EventFlyers({ events }: { events: Event[] }) {
  const upcoming = useUpcomingEvents(events).slice(0, 2);
  if (!upcoming.length) return null;

  return (
    <section className="section-wrap" id="events">
      <div className="section-inner ministry-layout">
        <div className="ministry-intro">
          <p className="eyebrow eyebrow-center">What&apos;s Coming Up</p>
          <h2 className="section-heading">
            Upcoming <em>Events</em>
          </h2>
          <Link href="/events" className="btn-ghost flyer-all">
            View All Events <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="ministry-scroller">
          <div className="ministry-cards flyer-cards">
            {upcoming.map((e) => (
              <Link key={e.id} href="/events" className="ministry-card">
                <Image src={e.flyer!} alt="" width={1080} height={1350} />
                <div className="ministry-caption">
                  <h3>{e.title}</h3>
                  {/* UTC because the date has no time; local time would show the day before in Chicago. */}
                  <p>{formatDate(e.date, { weekday: "short", month: "short", year: undefined, timeZone: "UTC" })}, {e.time}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
