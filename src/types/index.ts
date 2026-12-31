export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: number;
  featured: boolean;
  content?: string;
  lessonCount?: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceTime {
  day: string;
  name: string;
  time: string;
  description?: string;
  highlighted?: boolean;
  phone?: string;
  zoomLink?: string;
  zoomPassword?: string;
}

export interface Belief {
  glyph: string;
  title: string;
  description: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  /** 4:5 flyer in /public. Events that have one can appear on the homepage. */
  flyer?: string;
}

export interface Sermon {
  id: string;
  title: string;
  pastor: string;
  date: string;
  scripture: string;
  duration: string;
  category: string;
  description: string;
}

export interface HistoryEra {
  id: string;
  title: string;
  span: string;
  intro: string;
}

export interface HistoryEvent {
  id: string; // slug, used as the URL hash
  year: number;
  dateLabel: string;
  era: string; // HistoryEra id
  title: string;
  place: string;
  summary: string;
  body: string[];
}

export interface Ministry {
  id: string; // used as the URL hash
  name: string;
  subtitle?: string;
  intro: string;
  focus: { title: string; text: string }[];
  leaders?: { role: string; name: string }[];
  service?: string; // name of its entry in serviceTimes
  photos?: { src: string; alt: string }[];
  widePhotos?: boolean; // 5:4 group photos instead of 4:5
}
