// Santa spotted map: every Santa visit listed on the site, plus family
// spottings Rob has approved. Pins are approximate unless approx is false.
// To add a family spotting: append to APPROVED_SIGHTINGS (the email from
// the form includes a ready-to-paste block) and push.

export type SantaPinStatus = "confirmed" | "check" | "lastyear";

export interface SantaPin {
  id: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  /** True when the pin is placed from the street or area, not the building. */
  approx: boolean;
  status: SantaPinStatus;
  when: string;
  details: string;
  link?: string;
  linkLabel?: string;
}

export interface SantaSighting {
  id: string;
  place: string;
  lat: number;
  lng: number;
  /** ISO date of the sighting. */
  date: string;
  note: string;
  /** Path under /public, e.g. /images/santa-spottings/xyz.jpg */
  photo?: string;
  photoAlt?: string;
  /** First name or initials only. */
  by?: string;
}

export const STATUS_LABEL: Record<SantaPinStatus, string> = {
  confirmed: "Confirmed for 2026",
  check: "Check before you go",
  lastyear: "Ran last year, 2026 to be confirmed",
};

// Rule (Rob, 13 Dec 2026): a pin goes on the map only when we have a street
// address or coordinates from a named source. Everything else is listed under
// the map in UNMAPPED_EVENTS with no pin, until the address is confirmed.
export const SANTA_PINS: SantaPin[] = [
  {
    id: "one-bangkok",
    name: "One Bangkok: A Moment with Santa",
    area: "Wireless Road",
    lat: 13.7254,
    lng: 100.544,
    approx: false,
    status: "confirmed",
    when: "24 to 27 Dec, sessions at 12:30pm, 3pm and 5:30pm",
    details:
      "G Floor Parade, near TISSOT. Three photo sessions a day, at 12:30pm, 3pm and 5:30pm. Show shopping or dining receipts totalling 1,500 baht or more (up to two can be combined), or redeem 3 points in the One Bangkok app. Confirmed by One Bangkok Contact Center.",
  },
  {
    id: "siam-paragon",
    name: "Siam Paragon: The Magical Celebration",
    area: "Siam",
    lat: 13.7461,
    lng: 100.5347,
    approx: false,
    status: "confirmed",
    when: "24 and 25 Dec, 1pm, 3pm and 5pm",
    details: "Santa gives gifts to everyone at 1pm, 3pm and 5pm on both days, confirmed by Siam Paragon. The celebration runs 6 Nov to 10 Jan.",
  },
  {
    // Address and coordinates are from the hotel's own location page
    // (2 Wireless Rd, Lumpini, Pathumwan 10330). The Santa visit is from
    // BK Magazine's 2026 Christmas list and the BKK Kids Santa roundup.
    id: "movenpick-bdms",
    name: "Mövenpick BDMS Wellness Resort: Christmas Eve dinner",
    area: "Wireless Road",
    lat: 13.747718,
    lng: 100.547316,
    approx: false,
    status: "check",
    when: "Thu 24 Dec, dinner at Nourish",
    details:
      "Christmas Eve dinner at Nourish with a special visit from Santa, as listed by BK Magazine and the BKK Kids Santa roundup. We have not confirmed it with the hotel, so ask about price and booking.",
  },
];

/**
 * Santa events with no confirmed street address yet. They show as a list under
 * the map, with no pin. Details come from the organisers' own listings; where
 * another source disagrees, the note says so. Past events are left out.
 */
export interface UnmappedEvent {
  id: string;
  name: string;
  when: string;
  where: string;
  details: string;
}

export const UNMAPPED_EVENTS: UnmappedEvent[] = [
  {
    id: "kensington",
    name: "Kensington Learning Space Christmas workshop",
    when: "14 to 23 Dec, half-day sessions",
    where: "Taling Chan (no street address found)",
    details: "Ages 1.5 to 3 and 4 to 9, with a surprise from Santa. 2,900 baht per session. Register on LINE @KLearningSpace.",
  },
  {
    id: "little-footsteps",
    name: "Little Footsteps: Meet Santa Bill",
    when: "Tue 22 Dec, 10am to 12pm (BKK Kids also lists 15 Dec)",
    where: "Near Srinagarindra (no street address found)",
    details: "Christmas Party Package 800 baht for one child and two adults, with a snack box. Spaces are limited. Message them on LINE @fanyhou or call 089 893 6988, and ask which dates are still open.",
  },
  {
    id: "bumpsy-daisy",
    name: "Bumpsy Daisy: Santa Bill meet and greet",
    when: "Mon 21 Dec, 2:30pm to 4:30pm",
    where: "Bravo BKK Mall, 4th floor, Petchburi Road (their new home, confirmed by Bumpsy Daisy; the old Sukhumvit 31 address is out of date)",
    details: "Private 30-minute slots, with only six families per slot so there is time to talk with Santa and take photos. Book online at bumpsydaisy.com/meet-santa-bill.php. Bookings are non-refundable but can be passed to a friend.",
  },
  {
    id: "londoner",
    name: "The Londoner Brew Pub: Santa Is Coming",
    when: "Wed 16 Dec, 4pm to 6pm (BK Magazine lists a Santa event there on 6 Dec, so confirm the date)",
    where: "1178 Pattanakarn Road, Suan Luang 10250 (from TableAgent, which does not say when it was last updated)",
    details: "Book by phone on 02 022 8025 or in person. Availability was very low when we checked.",
  },
  {
    id: "little-pea",
    name: "Little Pea: Wild Winter Rumpus",
    when: "Sat 19 and Sun 20 Dec, 10am to 5pm",
    where: "theCommons Thonglor, 335 Sukhumvit Rd, Thong Lo 17 Alley, Khlong Toei Nuea 10110 (from theCommons' own site)",
    details: "Santa's Cottage photos, cocoa bar, ornament workshop, artisan market and a free storytime at 2:30pm.",
  },
  {
    id: "bambini-villa",
    name: "Bambini Villa: Santa's Merry Town",
    when: "Thu 24 to Sun 27 Dec, 10am to 6pm",
    where: "Bambini Villa Sukhumvit 26 (the venue is listed at 18 Attha Kawi 1 Alley, Khlong Tan, by The Beat, for a different event, so confirm where this one is held)",
    details: "Santa's house, live shows, a paint shop, bakery and craft cottage. Walk-in only, no pre-booking, and ticket prices were not announced when we checked.",
  },
];

/** Family spottings Rob has approved. Newest first. */
export const APPROVED_SIGHTINGS: SantaSighting[] = [
  {
    id: "mxu0ubdm",
    place: "EmQuartier",
    lat: 13.7320064,
    lng: 100.5697214,
    date: "2026-12-19",
    note: "",
  },
];

export const MAP_CENTER: [number, number] = [13.7367, 100.5532];
export const MAP_ZOOM = 12;
