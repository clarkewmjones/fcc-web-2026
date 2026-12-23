export type ChurchEvent = {
  year: number;
  month: number;
  day: number;
  dayEnd: number | null;
  title: string;
  desc: string;
  time: string;
  tag: string;
  href?: string;
  hrefLabel?: string;
};

// Stable, URL/DOM-safe id for an event, used to link a calendar day to its card in the list.
export function eventSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const ALL_EVENTS: ChurchEvent[] = [
  {
    year: 2026,
    month: 8,
    day: 2,
    dayEnd: null,
    title: "ONWARD Sunday — 30th Anniversary Vision",
    desc: "We will launch our 30th Anniversary Campaign. To the glory of God we have reached this ministry milestone. Join us for special messages, volunteer opportunities, and intercessory prayer.",
    time: "Sunday · All Services",
    tag: "ONWARD",
  },
  {
    year: 2026,
    month: 8,
    day: 8,
    dayEnd: null,
    title: "Men's Ministry Breakfast Fellowship",
    desc: "Men young and older are welcome to this delicious time of great food and prayer at the Parsonage.",
    time: "Saturday · 8:00 AM",
    tag: "MEN'S MINISTRY",
  },
  {
    year: 2026,
    month: 8,
    day: 16,
    dayEnd: null,
    title: "Back to School Sunday",
    desc: "School supplies and a special Pastoral prayer for all students and teachers as they return to the classroom.",
    time: "Sunday · 11:00 AM",
    tag: "BACK TO SCHOOL",
  },
  {
    year: 2026,
    month: 8,
    day: 30,
    dayEnd: null,
    title: "Round Up Sunday",
    desc: "Get out your western wear and we are going to round up all the strays!",
    time: "Sunday · 11:00 AM",
    tag: "ROUND UP",
  },
  {
    year: 2026,
    month: 9,
    day: 6,
    dayEnd: null,
    title: "Labor Day Weekend — 30th Anniversary Jubilee Begins",
    desc: "The beginning of our 30th Anniversary Jubilee month. Join us as we celebrate God's faithfulness over three decades of ministry.",
    time: "Sunday · All Services",
    tag: "30 YEARS",
  },
  {
    year: 2026,
    month: 9,
    day: 12,
    dayEnd: null,
    title: "Pastor Rick's 68th Birthday Celebration",
    desc: "",
    time: "",
    tag: "BIRTHDAY",
  },
  {
    year: 2026,
    month: 9,
    day: 13,
    dayEnd: null,
    title: "Grandparents Sunday",
    desc: "We have a special gift and presentation for all the Grandparents attending. Honor the pillars of faith in our families and community.",
    time: "Sunday · 11:00 AM",
    tag: "SPECIAL",
  },
  {
    year: 2026,
    month: 9,
    day: 16,
    dayEnd: 20,
    title: "ONWARD — 30th Anniversary Week",
    desc: "Special Guests: Evangelist Nathan Kline · Bishop Marsh Jones · The Singing Jewetts\n\nWed 9/16 · 7:00 PM — REMEMBERING: 30 Years of God's Faithfulness\nThu 9/17 · 7:00 PM — RENEWING: A fresh commitment to witnessing\nFri 9/18 · 7:00 PM — REKINDLING: A Night of Homecoming\nSat 9/19 · 6:00 PM — REACHING: Touching our Community\nSun 9/20 · 11:00 AM — CELEBRATING: God's great faithfulness\nSun 9/20 · 6:00 PM — ONWARD! The way forward into our 31st year",
    time: "Sept 16–20 · Wed–Sun",
    tag: "30 YEARS",
  },
  {
    year: 2026,
    month: 9,
    day: 27,
    dayEnd: null,
    title: "Hear Andrew Durst Preaching",
    desc: "",
    time: "Sunday · 11:00 AM",
    tag: "GUEST SPEAKER",
  },
  {
    year: 2026,
    month: 10,
    day: 4,
    dayEnd: null,
    title: "Each One. Reach One. Teach One. — Launch Sunday",
    desc: "Special Guest: Dr. Joel Brown, PhD Cornell University, Creation Research Society.\n\n\"Creation is more than intricate design, it is beautiful artwork.\"",
    time: "Sunday · 11:00 AM",
    tag: "LAUNCH",
  },
  {
    year: 2026,
    month: 10,
    day: 11,
    dayEnd: null,
    title: "Hear Lucas Schaefer Preaching",
    desc: "",
    time: "Sunday · 11:00 AM",
    tag: "GUEST SPEAKER",
  },
  {
    year: 2026,
    month: 11,
    day: 1,
    dayEnd: null,
    title: "Guest Speaker Girish Kumar — Ministry to Muslims",
    desc: "Special guest speaker from India, ministering to Muslims.",
    time: "Sunday · 11:00 AM",
    tag: "GUEST SPEAKER",
  },
  {
    year: 2026,
    month: 11,
    day: 6,
    dayEnd: null,
    title: "Inter-Church Holiness Convention — Missouri",
    desc: "David Fulton, Moderator · Dan Cope, Preaching · Dan and Beverly Cope, Singing.\n\nFor more information contact Stephen Cassady, 570-658-1030.",
    time: "Friday · 7:00 PM",
    tag: "CONVENTION",
  },
  {
    year: 2026,
    month: 11,
    day: 21,
    dayEnd: null,
    title: "FCC Annual Thanksgiving Dinner",
    desc: "Five Oaks Community Center · 1200 N. Warson Road, Olivette, MO 63132\n\nEveryone is welcome to this wonderful Family of God tradition. Great Food. Great Fun. Great Fellowship. Invite your friends and family.",
    time: "Saturday · 6:00 PM",
    tag: "FELLOWSHIP",
    href: "/thanksgiving",
    hrefLabel: "VIEW & SHARE THE INVITATION",
  },
  {
    year: 2026,
    month: 11,
    day: 22,
    dayEnd: null,
    title: "Heritage Sunday",
    desc: "\"Ask for the old paths where is the good way!\"\n\nBring antiques, wear century old styles, lighting with kerosene lamps and more.",
    time: "Sunday · All Services",
    tag: "HERITAGE",
  },
  {
    year: 2026,
    month: 11,
    day: 29,
    dayEnd: null,
    title: "First Sunday of Advent",
    desc: "\"JOY! JOY! JOY!\"\n\n\"I bring you tidings of exceeding great joy!\" — our Advent theme this year.",
    time: "Sunday · All Services",
    tag: "ADVENT",
  },
  {
    year: 2026,
    month: 12,
    day: 20,
    dayEnd: null,
    title: "Community Candlelight Christmas Concert",
    desc: "Sunday 6:00 PM · The Bradford Family · Free Admission\n\nSing along carols with real candlelight. The Bradford Family singing and ringing handbells. Christmas cookies! Everyone is welcome.",
    time: "Sunday · 6:00 PM",
    tag: "CHRISTMAS",
    href: "/christmas-concert",
    hrefLabel: "VIEW & SHARE THE INVITATION",
  },
  {
    year: 2026,
    month: 12,
    day: 20,
    dayEnd: null,
    title: "Christmas Sunday",
    desc: "Celebrate the Birth of our Savior with the Family of God.",
    time: "Sunday · All Services",
    tag: "CHRISTMAS",
  },
  {
    year: 2026,
    month: 12,
    day: 27,
    dayEnd: null,
    title: "Last Sunday of 2026",
    desc: "Hear Evangelist Andrew Durst.",
    time: "Sunday · 11:00 AM",
    tag: "GUEST SPEAKER",
  },
  {
    year: 2026,
    month: 12,
    day: 31,
    dayEnd: null,
    title: "New Year's Eve Watchnight Service",
    desc: "Pray in the New Year.",
    time: "Thursday · 11:00 PM",
    tag: "WATCHNIGHT",
  },
  {
    year: 2027,
    month: 1,
    day: 3,
    dayEnd: null,
    title: "First Sunday of 2027",
    desc: "Start the new year out right!",
    time: "Sunday · All Services",
    tag: "NEW YEAR",
  },
  {
    year: 2027,
    month: 1,
    day: 24,
    dayEnd: null,
    title: "Sanctity of Human Life Sunday",
    desc: "Jesus said, \"I am come that ye may have life.\"",
    time: "Sunday · All Services",
    tag: "SANCTITY OF LIFE",
  },
];

// Returns events that haven't finished yet, so the events page
// automatically drops past events without needing a manual edit.
export function getUpcomingEvents(events: ChurchEvent[] = ALL_EVENTS): ChurchEvent[] {
  // Compare by the St. Louis date: the server runs on UTC, which would drop
  // evening events at 6 PM Central on the day they happen.
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  const pad = (n: number) => String(n).padStart(2, "0");

  return events.filter((event) => {
    const endDay = event.dayEnd ?? event.day;
    return `${event.year}-${pad(event.month)}-${pad(endDay)}` >= today;
  });
}
