// Festive messages for the mirror, based on how close the next holiday is.
// Countdowns are in "sleeps" — the way kids count.

export type FestiveMessage = { message: string; special?: boolean };

type Lines = string[] | ((year: number) => string[]);
type Holiday = {
  name: string | ((year: number) => string); // used in "N sleeps until {name}!"
  date: (year: number) => Date;
  lead: number; // days before the holiday to start counting down
  countdown: Lines; // extra lines while counting down
  day: Lines; // lines on the day itself
  eve?: Lines; // lines on the day before
};

const at = (l: Lines, y: number) => (typeof l === "function" ? l(y) : l);

// Birthday comes from frontend-vite/.env.local (kept out of git), e.g.
//   VITE_CHARLIE_BIRTHDAY=2020-01-31
// With none set, there's no birthday countdown.
const BIRTHDAY = /^(\d{4})-(\d{2})-(\d{2})$/.exec((import.meta.env.VITE_CHARLIE_BIRTHDAY as string | undefined) || "");
const BIRTH_YEAR = BIRTHDAY ? Number(BIRTHDAY[1]) : 0;
const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

const md = (month: number, day: number) => (y: number) => new Date(y, month - 1, day);

// nth weekday of a month (weekday: 0 = Sunday), e.g. 4th Thursday of November
const nthWeekday = (month: number, weekday: number, n: number) => (y: number) => {
  const first = new Date(y, month - 1, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(y, month - 1, 1 + offset + (n - 1) * 7);
};

// Western Easter (anonymous Gregorian algorithm)
const easter = (y: number) => {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
};

const HOLIDAYS: Holiday[] = [
  {
    name: "the New Year", date: (y) => new Date(y + 1, 0, 1), lead: 6,
    countdown: ["Can you stay up until midnight?", "A brand new year is almost here!"],
    eve: ["It's New Year's Eve!", "Get ready to count down: 10, 9, 8..."],
    day: ["Happy New Year, Charlie!", "Hello, new year!"],
  },
  {
    name: "Valentine's Day", date: md(2, 14), lead: 13,
    countdown: ["You are so loved!", "Who will you give a valentine to?"],
    day: ["Happy Valentine's Day, Charlie!", "We love you to the moon and back!"],
  },
  {
    name: "St. Patrick's Day", date: md(3, 17), lead: 7,
    countdown: ["Watch out for leprechauns!", "Are you wearing green?"],
    day: ["Happy St. Patrick's Day!", "Don't get pinched — wear green!"],
  },
  {
    name: "Easter", date: easter, lead: 14,
    countdown: ["Egg hunt coming soon!", "Get your egg basket ready!"],
    day: ["Happy Easter, Charlie!", "Time for an egg hunt!"],
  },
  {
    name: "the Fourth of July", date: md(7, 4), lead: 7,
    countdown: ["Fireworks are coming!", "Boom! Crackle! Pop!"],
    day: ["Happy Fourth of July!", "Fireworks tonight!"],
  },
  {
    name: "Halloween", date: md(10, 31), lead: 30,
    countdown: ["Boo!", "What will you be for Halloween?", "Spooky season is here!"],
    day: ["Happy Halloween! Trick or treat!", "Boo! Happy Halloween, Charlie!"],
  },
  {
    name: "Thanksgiving", date: nthWeekday(11, 4, 4), lead: 24,
    countdown: ["Gobble gobble!", "What are you thankful for?"],
    day: ["Happy Thanksgiving, Charlie!", "Gobble gobble! Time for turkey!"],
  },
  {
    name: "Christmas", date: md(12, 25), lead: 30,
    countdown: ["The Christmas lights are twinkling!", "Who will you make a present for?", "Hot cocoa weather!", "Christmas is coming!"],
    eve: ["Christmas is tomorrow!", "Can you wait one more sleep?", "Get cozy — Christmas is almost here!"],
    day: ["Merry Christmas, Charlie!", "Time to open presents!", "Merry Christmas! We love you!"],
  },
];

if (BIRTHDAY) HOLIDAYS.unshift(
  {
    name: (y) => `your ${ordinal(y - BIRTH_YEAR)} birthday`, date: md(Number(BIRTHDAY![2]), Number(BIRTHDAY![3])), lead: 30,
    countdown: (y) => [`You're almost ${y - BIRTH_YEAR}!`, "What kind of cake do you want?", "Birthday boy coming soon!"],
    eve: (y) => [`Tomorrow you'll be ${y - BIRTH_YEAR}!`, "Birthday tomorrow!"],
    day: (y) => [`Happy ${ordinal(y - BIRTH_YEAR)} Birthday, Charlie!`, `You're ${y - BIRTH_YEAR} today!`, "It's your birthday!"],
  });

const DAY = 86_400_000;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

const plural = (n: number) => (n === 1 ? "1 more sleep" : `${n} sleeps`);

/** All the lines to rotate through today (always at least one). */
export function festiveMessages(now: Date = new Date(), fallback = "Hello Beautiful Boy!"): FestiveMessage[] {
  const today = startOfDay(now);
  let best: { h: Holiday; days: number; year: number } | null = null;
  for (const h of HOLIDAYS) {
    // check this year's and next year's date (New Year's uses y+1 internally)
    for (const y of [today.getFullYear() - 1, today.getFullYear(), today.getFullYear() + 1]) {
      const days = Math.round((startOfDay(h.date(y)).getTime() - today.getTime()) / DAY);
      if (days >= 0 && days <= h.lead && (!best || days < best.days)) best = { h, days, year: h.date(y).getFullYear() };
    }
  }
  if (!best) return [{ message: fallback }];
  const { h, days, year } = best;
  if (days === 0) return at(h.day, year).map((message) => ({ message, special: true }));
  const name = typeof h.name === "function" ? h.name(year) : h.name;
  const lines: FestiveMessage[] = [{ message: `${plural(days)} until ${name}!` }];
  for (const message of at(days === 1 && h.eve ? h.eve : h.countdown, year)) lines.push({ message });
  lines.push({ message: fallback });
  return lines;
}
