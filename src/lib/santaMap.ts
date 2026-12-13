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
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Our Santa guide",
  },
  {
    id: "siam-paragon",
    name: "Siam Paragon: The Magical Celebration",
    area: "Siam",
    lat: 13.7461,
    lng: 100.5347,
    approx: false,
    status: "confirmed",
    when: "24 and 25 Dec",
    details: "Santa gives gifts to everyone, confirmed by Siam Paragon. The celebration runs 6 Nov to 10 Jan.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Our Santa guide",
  },
  {
    id: "centralworld",
    name: "CentralWorld Christmas Village",
    area: "Ratchaprasong",
    lat: 13.7466,
    lng: 100.5392,
    approx: false,
    status: "check",
    when: "Weekend afternoons and 24 to 25 Dec",
    details: "Santa listed on weekend afternoons, around 3pm to 5pm, plus 24 and 25 December. We have asked CentralWorld to confirm.",
    link: "/blog/christmas-in-bangkok-with-kids#santa",
    linkLabel: "Christmas guide",
  },
  {
    id: "asiatique",
    name: "Asiatique The Riverfront",
    area: "Charoen Krung",
    lat: 13.7046,
    lng: 100.5035,
    approx: false,
    status: "check",
    when: "December evenings, about 5pm to 7pm",
    details: "An early-evening Santa slot that suits children who nap in the afternoon. We have asked Asiatique to confirm.",
    link: "/blog/christmas-in-bangkok-with-kids#santa",
    linkLabel: "Christmas guide",
  },
  {
    id: "bambi",
    name: "BAMBI Christmas Party",
    area: "Soi Srinakarin 24",
    lat: 13.7115,
    lng: 100.6405,
    approx: true,
    status: "confirmed",
    when: "Sat 12 Dec, 10am to 1pm",
    details:
      "At Baantonkla Cafe. Santa photos, crafts, carols, pool play and a light lunch. Members 520 baht, non-members 650 baht per adult (12 and over), under 12s free. Register through BAMBI.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details and booking",
  },
  {
    id: "bumpsy-daisy",
    name: "Bumpsy Daisy: Santa Bill meet and greet",
    area: "Sukhumvit Soi 31",
    lat: 13.7345,
    lng: 100.5705,
    approx: true,
    status: "confirmed",
    when: "Sun 13 Dec, 9:30am to 11:30am",
    details: "Private 30-minute slots with Santa Bill, booked online. Bookings are non-refundable but can be passed to a friend.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details and booking",
  },
  {
    id: "londoner",
    name: "The Londoner Brew Pub: Santa Is Coming",
    area: "Phatthanakan Road",
    lat: 13.7245,
    lng: 100.6345,
    approx: true,
    status: "confirmed",
    when: "Wed 16 Dec, 4pm to 6pm",
    details: "Book by phone on 02 022 8025 or in person. Availability was very low when we checked.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details and booking",
  },
  {
    id: "little-footsteps",
    name: "Little Footsteps: Meet Santa Bill",
    area: "Srinagarindra 62, Prawet",
    lat: 13.6985,
    lng: 100.6885,
    approx: true,
    status: "confirmed",
    when: "Tue 22 Dec, 10am to 12pm",
    details: "Christmas Party Package 800 baht for one child and two adults, with a snack box. Spaces are limited. Ask whether 15 December is still open.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details and booking",
  },
  {
    id: "little-pea",
    name: "Little Pea: Wild Winter Rumpus",
    area: "theCommons Thonglor",
    lat: 13.7316,
    lng: 100.5842,
    approx: true,
    status: "confirmed",
    when: "Sat 19 and Sun 20 Dec, 10am to 5pm",
    details: "Santa's Cottage photos, cocoa bar, ornament workshop, artisan market and a free storytime at 2:30pm.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details",
  },
  {
    id: "kensington",
    name: "Kensington Learning Space Christmas workshop",
    area: "Taling Chan",
    lat: 13.7755,
    lng: 100.433,
    approx: true,
    status: "confirmed",
    when: "14 to 23 Dec, half-day sessions",
    details: "Ages 1.5 to 3 and 4 to 9, with a surprise from Santa. 2,900 baht per session. Register on LINE @KLearningSpace.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details and booking",
  },
  {
    id: "bambini-villa",
    name: "Bambini Villa: Santa's Merry Town",
    area: "Sukhumvit 26",
    lat: 13.7242,
    lng: 100.5655,
    approx: true,
    status: "confirmed",
    when: "24 to 27 Dec, 10am to 6pm",
    details: "Santa's house, live shows, a paint shop, bakery and craft cottage. Walk-in only, no pre-booking.",
    link: "/blog/where-to-meet-santa-in-bangkok",
    linkLabel: "Details",
  },
  // Santa at Christmas dinner. These ran last year, so 2026 menus and Santa
  // visits are to be confirmed. Prices are in the Christmas guide.
  ...(
    [
      ["intercontinental", "InterContinental Bangkok", "Ploenchit", 13.7442, 100.5434, "Christmas Eve dinner with Santa"],
      ["sukhothai", "The Sukhothai Bangkok", "Sathorn", 13.7226, 100.5478, "Santa and Santarina hand out gifts at Christmas Eve dinner"],
      ["anantara-siam", "Anantara Siam Bangkok", "Ratchadamri", 13.7449, 100.5395, "Grand Siam Christmas Brunch with Santa"],
      ["chatrium", "Chatrium Riverside Bangkok", "Charoen Krung", 13.6937, 100.5115, "Christmas Eve feast on the river barge with Santa"],
      ["marriott-marquis", "Bangkok Marriott Marquis Queen's Park", "Sukhumvit 22", 13.729, 100.5695, "Goji Christmas buffets with a Santa visit"],
      ["rosewood", "Rosewood Bangkok", "Ploenchit", 13.7436, 100.5478, "Christmas Eve with Santa and a cookie workshop"],
      ["shangri-la", "Shangri-La Bangkok", "Riverside", 13.7219, 100.5139, "NEXT2 Cafe Christmas Eve buffet"],
      ["millennium-hilton", "Millennium Hilton Bangkok", "Riverside", 13.724, 100.5109, "Riverside Christmas Eve buffet"],
      ["the-mesh", "The Mesh", "Sukhumvit", 13.7295, 100.5688, "Christmas Day lunch with a kids' corner and Santa lucky draw"],
    ] as const
  ).map(
    ([id, name, area, lat, lng, what]): SantaPin => ({
      id,
      name,
      area,
      lat,
      lng,
      approx: true,
      status: "lastyear",
      when: "Christmas Eve and Christmas Day dinners",
      details: `${what}. This ran last year, so check the 2026 date, price and Santa visit with the hotel.`,
      link: "/blog/christmas-in-bangkok-with-kids#dinners",
      linkLabel: "Christmas dinners and prices",
    })
  ),
];

/** Family spottings Rob has approved. Newest first. */
export const APPROVED_SIGHTINGS: SantaSighting[] = [];

export const MAP_CENTER: [number, number] = [13.7367, 100.5532];
export const MAP_ZOOM = 12;
