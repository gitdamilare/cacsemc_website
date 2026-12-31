import { useSyncExternalStore } from "react";
import type { Event } from "@/types";

const subscribe = () => () => {};

// Church-local date as YYYY-MM-DD. The day turns at 1 AM so the night vigil stays listed until it ends.
const today = () =>
  new Date(Date.now() - 60 * 60 * 1000).toLocaleDateString("en-CA", { timeZone: "America/Chicago" });

/** The static HTML lists every event; the visitor's browser then drops the finished ones. */
export function useUpcomingEvents(events: Event[]) {
  const from = useSyncExternalStore(subscribe, today, () => "");
  return events.filter((e) => e.date >= from);
}
