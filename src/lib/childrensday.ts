// Children's Day (Wan Dek) in Bangkok with kids. One page refreshed every year
// at the same URL (/blog/childrens-day-in-bangkok-with-kids), so links and
// rankings carry over from year to year.
//
// Children's Day is the second Saturday of January. The 2027 date (Sat 9 Jan)
// was confirmed by the Government Public Relations Department (prd.go.th,
// 21 Dec 2026).
//
// Listings marked `confirmed` have a published 2027 programme. Where the only
// source is a news report and the organiser's own page could not be opened,
// the card carries a "Details from news reports" badge and names the paper in
// its blurb. Every other item is what ran on Children's Day 2026 (Sat 10 Jan
// 2026), from The Thaiger (9 Jan 2026), The Nation (7 and 8 Jan 2026) and the
// One Bangkok press release (5 Jan 2026), and shows a "2026:" label. When a
// venue announces 2027, update the item, set `confirmed: true`, add the
// "y2027" flag and bump CHECKED.
//
// Next year: set the year, the date and every date below, and move confirmed
// items back to last year's programme until they announce.

import type { FinderGroup, FinderItem, FinderMeter, FinderToggle } from "@/lib/festive";

export const KIDS_DAY_SLUG = "childrens-day-in-bangkok-with-kids";
export const KIDS_DAY_PATH = `/blog/${KIDS_DAY_SLUG}`;
export const KIDS_DAY_YEAR = 2027;
export const LAST_YEAR = 2026;
/** Children's Day itself, Bangkok time (second Saturday of January). */
export const KIDS_DAY = "2027-01-09";
export const CHECKED = "2026-12-30";

export const KIDS_DAY_IMG_DIR = `/images/articles/${KIDS_DAY_SLUG}`;
export const KIDS_DAY_SHARE_IMAGE = `${KIDS_DAY_IMG_DIR}/childrens-day-in-bangkok-2027-family-guide.jpg`;

/** The official 2027 slogan from the Prime Minister, and The Nation's translation (13 Dec 2026). */
export const MOTTO_TH = "เรียนรู้โลกใหม่ รักความเป็นไทย ใส่ใจสังคม";
export const MOTTO_EN = "Learn about a new world, cherish your Thai identity and care about society.";

// ---------------------------------------------------------------- finder

export const PLACE_GROUPS: FinderGroup[] = [
  {
    id: "area",
    label: "Area",
    anyLabel: "Anywhere",
    options: [
      { id: "dusit", label: "Dusit and old town" },
      { id: "centre", label: "City centre" },
      { id: "north", label: "North Bangkok" },
      { id: "outer", label: "Pathum Thani" },
    ],
  },
  {
    id: "kind",
    label: "Type",
    anyLabel: "Any",
    options: [
      { id: "government", label: "Government buildings and bases" },
      { id: "learning", label: "Museums and learning" },
      { id: "mall", label: "Malls" },
    ],
  },
];

export const PLACE_TOGGLES: FinderToggle[] = [
  { id: "y2027", label: `${KIDS_DAY_YEAR} announced` },
  { id: "free", label: "Free" },
  { id: "indoor", label: "Indoors" },
];

export const CROWD_METER: FinderMeter = {
  icon: "person",
  label: "Crowd level (our estimate)",
  names: ["Calm", "Busy", "Packed"],
};

const lastYear = (start: string, end: string) => ({ start, end });

const NEWS = { text: "Details from news reports", tone: "plain" as const };

export const PLACES: FinderItem[] = [
  {
    name: "Sit in the Prime Minister's chair",
    venue: "Government House, Dusit",
    when: "Sat 9 Jan · times not yet published",
    facets: { area: ["dusit"], kind: ["government"] },
    flags: ["y2027"],
    level: 3,
    confirmed: true,
    badges: [{ text: "Times not yet published", tone: "warn" }, { text: "Free food and drinks", tone: "kids" }],
    blurb:
      "The Prime Minister's Office has confirmed that Government House opens to children again on 9 January. Children can sit in the Prime Minister's chair for a photo, see the Thai Khu Fah building, and visit booths with games, crafts, colouring and technology, with shows and prizes on the stage at the Santi Maitri building. Free food and drinks are handed out. Opening times, gates and any registration are not out yet. In 2026 it ran from 8am to 3:30pm, and the chair queue is always the longest of the day, so arrive at opening time.",
    link: "https://prd.go.th/main/article/8dbc7dfb-7822-4107-a35c-a813686815ba",
    start: "2027-01-09",
    end: "2027-01-09",
  },
  {
    name: "Parliament open day",
    venue: "Parliament building, Kiak Kai",
    when: "Sat 9 Jan · 8am to 3pm",
    facets: { area: ["dusit"], kind: ["government"] },
    flags: ["y2027", "indoor"],
    level: 2,
    confirmed: true,
    badges: [NEWS, { text: "President's chair photo", tone: "kids" }],
    blurb:
      "The Secretariat of the House of Representatives opens the Parliament building from 8am to 3pm, according to Daily News and Naewna (22 Dec 2026). Children can see the meeting chamber, the ceremonial hall and the spire, sit in the Parliament President's chair for a photo, learn what Parliament does and play at booths with prizes. Entry rules, parking and registration have not been published, so check the House's own channels the week before.",
    start: "2027-01-09",
    end: "2027-01-09",
  },
  {
    name: "Air Force flying displays",
    venue: "Royal Thai Air Force Wing 6, Don Mueang",
    when: "Sat 9 Jan · 7am to 4pm",
    facets: { area: ["north"], kind: ["government"] },
    flags: ["y2027"],
    level: 3,
    confirmed: true,
    badges: [NEWS, { text: "Register in advance", tone: "warn" }, { text: "Bring ID or passport", tone: "warn" }],
    blurb:
      "The Air Force's big day, with about 20 aircraft and more than 12 kinds of weapons and equipment on show, Khon and Krabi Krabong performances and a fancy drill team. The flying starts with a flypast at the 8am opening, then F-16 displays at 8:35am and 12:35pm, the Gripen at 9:35am and 1:20pm, and the AT-6 at 10:35am and 3:10pm. The Air Force Museum and the small airfield at Thung Si Kan join in too. Thansettakij (23 Dec 2026) reports that you register in advance in the RTAF Smart app and show an ID card or passport at the gate. Wings 1, 3, 4, 7 and 21 are not holding Children's Day this year.",
    start: "2027-01-09",
    end: "2027-01-09",
  },
  {
    name: "Nine play zones and free films",
    venue: "Thai PBS, Vibhavadi Rangsit Road",
    when: "Sat 9 Jan · 7am to 3pm",
    facets: { area: ["north"], kind: ["learning"] },
    flags: ["y2027", "free"],
    level: 2,
    free: true,
    confirmed: true,
    badges: [{ text: "Free", tone: "free" }, { text: "Kids' films all day", tone: "kids" }],
    blurb:
      "Thai PBS has published its 2027 programme: nine zones across its grounds and buildings, from a green market by the pool to a kids' TV zone in Building D, plus film screenings in the VIPA theatre, starting with Moomin at 9am and My Little Pony 2 at 10:30am, with Wishes (captioned) at 12:30pm. Walk in and check in at Zone 1 by the entrance. Thai PBS asks families to use public transport: the MRT Red Line to Lak Si (exit 1) or the Green Line to Bang Bua (exit 3), then a short ride.",
    link: "https://www.thaipbs.or.th/KidsDay",
    start: "2027-01-09",
    end: "2027-01-09",
  },
  {
    name: "Kids Stay Safe at TK Park",
    venue: "TK Park, 8th floor, CentralWorld",
    when: "Sat 9 Jan · 10am to 5pm",
    facets: { area: ["centre"], kind: ["learning"] },
    flags: ["y2027", "free", "indoor"],
    level: 2,
    free: true,
    confirmed: true,
    badges: [{ text: "Free for under 14s with one adult", tone: "free" }, { text: "Extra adults ฿20", tone: "price" }],
    blurb:
      "This year's theme is staying safe. Game stations teach children what to do in a flood, a forest fire or a bad PM2.5 day, and in everyday emergencies, with booths, crafts and prizes through the day. Children up to 14 get in free with one parent or guardian and collect a Day Pass at the front desk. Each extra adult who is not a TK Park member pays 20 baht. TK Park does not stamp parking, so CentralWorld's normal charges apply. Air conditioned and right by BTS Chit Lom, so a good pick with little ones.",
    link: "https://tkpark.or.th/project/activity/tkpark-childrens-day-2027",
    start: "2027-01-09",
    end: "2027-01-09",
  },
  {
    name: "Pokémon zone and the hero stamp trail",
    venue: "CentralWorld, Ratchaprasong",
    when: "Mon 4 to Sun 10 Jan",
    facets: { area: ["centre"], kind: ["mall"] },
    flags: ["y2027", "indoor"],
    level: 3,
    confirmed: true,
    badges: [NEWS, { text: "Pokémon zone free", tone: "free" }],
    blurb:
      "Central Pattana runs Central Kids' Day at its malls from 4 to 10 January, according to Daily News (24 Dec 2026). CentralWorld has a free Pokémon Experience Zone for the series' 30th anniversary, with a Pikachu meet and greet, Pikachu parades twice a day, games and photo spots, plus a SUPER10HERO stamp trail around the mall that ends in a prize draw. The stamp and prize conditions were not published. A separate 4.5km Pokémon Run is on 9 and 10 January, so the mall will be very busy that weekend: go on a weekday if you can. Central Bangna has a giant slide.",
    start: "2027-01-04",
    end: "2027-01-10",
  },
  {
    name: "World Playground and free LEGO cups",
    venue: "Siam Paragon, Pathum Wan",
    when: "All of January · Children's Day extras on Sat 9 Jan",
    facets: { area: ["centre"], kind: ["mall"] },
    flags: ["y2027", "indoor"],
    level: 3,
    confirmed: true,
    badges: [NEWS, { text: "500 free LEGO cups on the 9th", tone: "free" }],
    blurb:
      "Siam Paragon runs its World Playground through January, according to The Bangkok Insight (29 Dec 2026). LEGO Kid's Day fills the Fashion Hall on level 1 from 7 to 13 January with building stations, a giant brick and an AI minifigure studio, and 500 free LEGO cups go out on the 9th. There is free live music on Children's Day, a Keroro mascot visit, an electric kids' motorbike rally at Park Paragon (7 to 10 January) and a fitness challenge for ages 6 to 17 in NEX Hall (8 to 10 January, registration needed). A stamp passport earns prizes. Most prices were not published, and the gift card offers need a minimum spend.",
    start: "2027-01-07",
    end: "2027-01-13",
  },
  {
    name: "Kidult play and craft market",
    venue: "Museum Siam, Rattanakosin",
    when: "Fri 8 to Sun 10 Jan · 3pm to 9pm, from 10am on Sat 9",
    facets: { area: ["dusit"], kind: ["learning"] },
    flags: ["y2027", "free"],
    level: 2,
    free: true,
    confirmed: true,
    badges: [NEWS, { text: "Free", tone: "free" }],
    blurb:
      "Kidult 2027 fills the plaza in front of Museum Siam with a playground, art and craft activities, and stalls of toys, trinkets and goods from small sellers, according to Time Out Bangkok (15 Dec 2026). Entry is free and it is open to all ages. It runs 3pm to 9pm, but on Children's Day it opens at 10am. Outdoors and close to MRT Sanam Chai.",
    start: "2027-01-08",
    end: "2027-01-10",
  },
  {
    name: "Games at the Children's Discovery Museum",
    venue: "Bangkok Children's Discovery Museum, Chatuchak",
    when: "Sat 10 Jan · 8am or 9am to 4pm",
    facets: { area: ["north"], kind: ["learning"] },
    flags: [],
    level: 3,
    badges: [{ text: "Price not published", tone: "plain" }],
    blurb:
      "The city's children's museum by Chatuchak Park ran themed games and activities all day in 2026. Some reports call it Bangkok Children's Museum No. 1, and families were asked to bring a cloth bag for giveaways. The 2027 programme has not been announced yet.",
    ...lastYear("2026-01-10", "2026-01-10"),
  },
  {
    name: "The Kids' Imaginarium",
    venue: "One Bangkok, The Storeys, Wireless Road",
    when: "Sat 10 and Sun 11 Jan · 10am to 9pm",
    facets: { area: ["centre"], kind: ["mall"] },
    flags: ["indoor"],
    level: 2,
    badges: [{ text: "Some stations need app points or a receipt", tone: "warn" }],
    blurb:
      "In 2026 children collected stamps in a Kids' Imaginarium passport around the mall, with free art performances and activities at Wireless House. Some stamp stations needed One Bangkok app points or a spending receipt, and goodie bags were capped at 200 a day, so the early arrivals got them. It ran over the whole weekend, which helps if Saturday is full. The 2027 programme has not been announced yet.",
    link: "https://www.onebangkok.com/en/press-media/one-bangkok-children-day-2026/",
    ...lastYear("2026-01-10", "2026-01-11"),
  },
  {
    name: "Junior nurses and first aid",
    venue: "Thai Red Cross, Sirindhorn Memorial Hall, Pathum Wan",
    when: "Sat 10 Jan · 9am to 3pm",
    facets: { area: ["centre"], kind: ["learning"] },
    flags: [],
    level: 2,
    badges: [{ text: "Free dental check-ups in 2026", tone: "kids" }],
    blurb:
      "In 2026 children tried first aid and CPR, played junior nurse, watched a Khon performance and could have a free dental check-up. Families were asked to bring a cloth bag. The 2027 programme has not been announced yet.",
    ...lastYear("2026-01-10", "2026-01-10"),
  },
  {
    name: "A commemorative coin for every child",
    venue: "Royal Thai Mint, Pathum Thani",
    when: "Sat 10 Jan · from 8am",
    facets: { area: ["outer"], kind: ["learning"] },
    flags: [],
    level: 2,
    badges: [{ text: "Price not published", tone: "plain" }],
    blurb:
      "In 2026 the Mint ran activities and gave each child a Children's Day commemorative coin. It is a long drive from central Bangkok, so pair it with the National Science Museum nearby. The 2027 programme has not been announced yet.",
    ...lastYear("2026-01-10", "2026-01-10"),
  },
  {
    name: "Science Avenue",
    venue: "National Science Museum, Pathum Thani",
    when: "Sat 10 Jan · morning to 5pm",
    facets: { area: ["outer"], kind: ["learning"] },
    flags: ["indoor"],
    level: 2,
    badges: [{ text: "Price not published", tone: "plain" }],
    blurb:
      "In 2026 the museum ran a Science Avenue of hands-on activities for Children's Day. A good one for curious older children, and mostly indoors. The 2027 programme has not been announced yet.",
    ...lastYear("2026-01-10", "2026-01-10"),
  },
];

/** Big names that run something most years but had not announced 2027 when we checked. */
export const NOT_YET = [
  "The Ministry of Education, which has said its 2027 programme will focus on AI, coding and robotics, but has not named a venue",
  "The Army and the Navy",
  "ICONSIAM, the EM District malls and Mega Bangna, which ran programmes in 2025",
  "One Bangkok, the Children's Discovery Museum, the Thai Red Cross, the Royal Thai Mint and the National Science Museum, listed above with their 2026 programmes",
  "Zoos: in 2026 six zoos run by the Zoological Park Organization gave children free entry, but none is in Bangkok. The nearest was Khao Kheow Open Zoo in Chon Buri, for children 135cm or shorter",
];

export const BY_AGE = [
  {
    who: "Toddlers and under 5s",
    title: "Indoors and near the BTS",
    picks: [
      "TK Park at CentralWorld, free for under 14s with one adult",
      "The Pokémon zone at CentralWorld on a weekday, before the weekend rush",
      "The Children's Discovery Museum, if it runs again",
    ],
  },
  {
    who: "Ages 5 to 9",
    title: "Big chairs and play zones",
    picks: [
      "Thai PBS for the play zones and a free film",
      "The Prime Minister's chair at Government House, at opening time",
      "Junior nurse at the Thai Red Cross, if it returns",
    ],
  },
  {
    who: "Ages 10 and up",
    title: "Jets, science and how the country works",
    picks: [
      "The Air Force flying displays at Don Mueang, registered in advance",
      "The Parliament chamber and the President's chair",
      "The National Science Museum and the Royal Thai Mint, if they run again",
    ],
  },
];

export const TIPS = [
  {
    title: "Arrive at opening time",
    text: "Prizes, gifts and goodie bags are first come, first served, and some have daily caps. One Bangkok's ran out at 200 a day in 2026. Queues for the big chair photos start before the gates open.",
  },
  {
    title: "Pick one venue and a backup",
    text: "Events are free or cheap, so they fill fast. Choose one main place, plus a calmer backup close by in case the queue is too long.",
  },
  {
    title: "Register and bring ID",
    text: "The Air Force base asks you to register in the RTAF Smart app first and show an ID card or passport at the gate. Expat families should bring passports for anywhere run by the government or the military.",
  },
  {
    title: "Pack a cloth bag",
    text: "Several venues hand out gifts and snacks and have asked families to bring their own bag.",
  },
  {
    title: "Expect it in Thai",
    text: "Most programmes are run in Thai. Younger children usually manage fine with games, crafts and shows, and it is a good chance to practise.",
  },
  {
    title: "Take the train",
    text: "CentralWorld is at BTS Chit Lom, the Air Force base is near Royal Thai Air Force Museum station on the BTS Green Line, and Thai PBS is a short ride from the MRT Red Line at Lak Si. Pathum Thani needs a car or Grab, and roads near every big venue jam by mid morning.",
  },
  {
    title: "Check the organiser's page the week before",
    text: "Most details come out in the first week of January, and many venues post times and rules only on Facebook. We update this page as they announce.",
  },
];

export const FAQ: { question: string; answer: string }[] = [
  {
    question: "When is Children's Day 2027 in Thailand?",
    answer:
      "Saturday 9 January 2027. Thai Children's Day, Wan Dek, is always the second Saturday of January, and the government's Public Relations Department has confirmed the 2027 date.",
  },
  {
    question: "Is Children's Day a public holiday in Thailand?",
    answer:
      "No. It always falls on a Saturday, and it is not a public holiday, so most shops and malls keep their usual hours. Expect heavy traffic near the big venues.",
  },
  {
    question: "What is the Children's Day motto for 2027?",
    answer: `Each year the Prime Minister gives children a motto. For 2027 Prime Minister Anutin Charnvirakul's is "${MOTTO_TH}", which The Nation translates as "${MOTTO_EN}"`,
  },
  {
    question: "Can expat children join Children's Day events?",
    answer:
      "Yes. Nothing we have read limits these events to Thai children. Bring passports for places that check ID, such as the Air Force base, and expect most activities to be in Thai.",
  },
  {
    question: "Where can kids sit in the Prime Minister's chair?",
    answer:
      "At Government House, which has confirmed it opens to children on 9 January 2027. Times are not published yet. Parliament also lets children sit in the Parliament President's chair, from 8am to 3pm. Both queues get long, so go early.",
  },
  {
    question: "Are zoos free on Children's Day 2027?",
    answer:
      "The 2027 plans have not been announced. In 2026 six zoos run by the Zoological Park Organization of Thailand let children in free, but none of them is in Bangkok. The nearest was Khao Kheow Open Zoo in Chon Buri, for children 135cm or shorter.",
  },
  {
    question: "Are the 2027 events confirmed?",
    answer: `${PLACES.filter((p) => p.confirmed).length} of the ${PLACES.length} places on this page have announced ${KIDS_DAY_YEAR} so far. Everything else is what ran in ${LAST_YEAR} and carries a ${LAST_YEAR} label. As venues announce their ${KIDS_DAY_YEAR} plans we update this page and mark the listing ${KIDS_DAY_YEAR} confirmed.`,
  },
];
