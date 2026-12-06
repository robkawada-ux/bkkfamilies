// Chinese New Year in Bangkok with kids. One page refreshed every year at the
// same URL (/blog/chinese-new-year-in-bangkok-with-kids), so links and
// rankings carry over from year to year.
//
// Listings marked `confirmed` have a published 2027 programme. At the time of
// writing only the Four Seasons Bangkok (its own Chinese New Year page) does.
// Every other item is what ran in LAST_YEAR (2026, Year of the Horse), taken
// from The Nation (4 Feb 2026), The Thaiger (6 and 12 Feb 2026) and HoneyKids
// Asia, and shows a "2026:" label. When a venue announces 2027, update the
// item, set `confirmed: true`, and bump CHECKED.
//
// Chinese New Year 2026 in Bangkok was unusual: the official Yaowarat
// celebration (17 to 18 Feb 2026) was cancelled by the Samphanthawong District
// Office during the mourning period for Queen Sirikit, the Queen Mother, while
// the light installations, food stalls and shops carried on. Do not describe
// the 2026 Yaowarat programme as a normal year.
//
// Next year: set the year, the new year date and every date below, and move
// confirmed items back to last year's programme until they announce.

import type { FinderGroup, FinderItem, FinderMeter, FinderToggle } from "@/lib/festive";

export const CNY_SLUG = "chinese-new-year-in-bangkok-with-kids";
export const CNY_PATH = `/blog/${CNY_SLUG}`;
export const CNY_YEAR = 2027;
export const LAST_YEAR = 2026;
/** New Year's Day itself, Bangkok time (Saturday). */
export const CNY_DAY = "2027-02-06";
export const CHECKED = "2026-12-06";

export const CNY_IMG_DIR = `/images/articles/${CNY_SLUG}`;
export const CNY_SHARE_IMAGE = `${CNY_IMG_DIR}/chinese-new-year-in-bangkok-2027-family-guide.jpg`;

// ---------------------------------------------------------------- finder

export const PLACE_GROUPS: FinderGroup[] = [
  {
    id: "area",
    label: "Area",
    anyLabel: "Anywhere",
    options: [
      { id: "chinatown", label: "Chinatown and old town" },
      { id: "river", label: "Riverside" },
      { id: "siam", label: "Siam and Pathum Wan" },
      { id: "sukhumvit", label: "Sukhumvit" },
    ],
  },
  {
    id: "kind",
    label: "Type",
    anyLabel: "Any",
    options: [
      { id: "show", label: "Lion and dragon dances" },
      { id: "market", label: "Lights and street food" },
      { id: "hotel", label: "Hotel activities and meals" },
      { id: "shrine", label: "Shrine and temple" },
    ],
  },
];

export const PLACE_TOGGLES: FinderToggle[] = [
  { id: "free", label: "Free" },
  { id: "kids", label: "Kids' activities" },
];

export const CROWD_METER: FinderMeter = {
  icon: "person",
  label: "Crowd level (our estimate)",
  names: ["Calm", "Busy", "Packed"],
};

const lastYear = (start: string, end: string) => ({ start, end });

export const PLACES: FinderItem[] = [
  {
    name: "Lion dance and Kids Club",
    venue: "Four Seasons Hotel Bangkok",
    when: "Fri 5 and Sat 6 Feb · times not yet published",
    facets: { area: ["river"], kind: ["hotel", "show"] },
    flags: ["kids"],
    level: 1,
    confirmed: true,
    badges: [{ text: "Hotel guests first, ask about access", tone: "warn" }, { text: "Lucky-symbol crafts", tone: "kids" }],
    blurb:
      "The only 2027 programme published so far. The hotel lists a lion dance in its Arrival Courtyard on 5 February, and a Kids Club on 5 and 6 February with lucky-symbol crafts, hands-on workshops, games and rituals. The page speaks of younger guests, so it looks aimed at people staying at the hotel. We are asking whether families from outside can watch or join in, and will update this card when we hear.",
    link: "https://www.fourseasons.com/bangkok/seasonal/chinese-new-year/",
    start: "2027-02-05",
    end: "2027-02-06",
  },
  {
    name: "Chinese New Year at River Park",
    venue: "ICONSIAM, Khlong San",
    when: "Thu 12 to Tue 17 Feb",
    facets: { area: ["river"], kind: ["show", "market"] },
    flags: ["kids"],
    level: 2,
    blurb:
      "The big riverside production. Last year the centrepiece was the 32 metre Long Ma dragon-horse procession, with Thai and Chinese performances, a multimedia fountain show on the Chao Phraya, a Guan Yu shrine and a Fortune Flavours Street of food stalls. A Lucky Angpao campaign handed out more than 8,300 prizes. Organisers expected footfall to rise by more than 10%, so go early in the day with little ones.",
    contact: "ICONSIAM PR team",
    ...lastYear("2026-02-12", "2026-02-17"),
  },
  {
    name: "Lion and dragon dances at CentralWorld",
    venue: "CentralWorld, Pathum Wan",
    when: "Thu 12 to Tue 17 Feb",
    facets: { area: ["siam"], kind: ["show"] },
    flags: ["kids"],
    level: 2,
    blurb:
      "A festive programme from 12 to 17 February in 2026, with a Tianma horse installation and lion and dragon dances by the Chinese Opera Association, plus Thai and Chinese cultural showcases. Indoor and air conditioned, easy by BTS, and a good first lion dance for a nervous child because you can step back into a shop.",
    ...lastYear("2026-02-12", "2026-02-17"),
  },
  {
    name: "Angpao giveaways and activities",
    venue: "Siam Paragon, Pathum Wan",
    when: "Wed 11 to Fri 20 Feb",
    facets: { area: ["siam"], kind: ["market"] },
    flags: ["kids"],
    level: 2,
    blurb:
      "Ten days of red envelope giveaways and activities in 2026. Details of how the giveaways work were not published, so check for any registration or minimum spend before you go.",
    ...lastYear("2026-02-11", "2026-02-20"),
  },
  {
    name: "Chinatown lights and street food",
    venue: "Yaowarat Road, Samphanthawong",
    when: "Daily, lights on from about 6pm to 11pm",
    facets: { area: ["chinatown"], kind: ["market"] },
    flags: ["free"],
    level: 3,
    free: true,
    badges: [{ text: "Free to walk", tone: "free" }, { text: "Street food from about ฿100", tone: "price" }, { text: "2026 was scaled back", tone: "warn" }],
    blurb:
      "The heart of Bangkok's Chinese New Year, and the most crowded place on this list in a normal year. In 2026 the official celebration on 17 and 18 February was cancelled during the national mourning period, though the light installations between Odeon Circle and the Chaloem Buri intersection, the street food and the gold shops carried on until 1 March. We do not yet know what 2027 will look like. If it runs, arrive about 6pm when the lights come on, go on a weekday, and use MRT Wat Mangkon, a ten minute walk away. Narrow pavements make strollers hard work: use a carrier.",
    ...lastYear("2026-02-01", "2026-03-01"),
  },
  {
    name: "Red envelopes, rewards and the Che Kung ceremony",
    venue: "Asiatique The Riverfront, Bang Kho Laem",
    when: "Sun 1 Feb to Wed 4 Mar",
    facets: { area: ["river"], kind: ["market", "show"] },
    flags: ["kids"],
    level: 2,
    blurb:
      "A month-long programme in 2026 of red envelopes, discounts and fortune-telling rewards, with a Che Kung ceremony on 11 February. Open air and spread out along the river, so there is room for children to wander. We are asking for the 2027 plans.",
    ...lastYear("2026-02-01", "2026-03-04"),
  },
  {
    name: "Dragon shows and pole-climbing lions",
    venue: "Banthat Thong, Chulalongkorn University Centenary Park",
    when: "Thu 19 to Sun 22 Feb",
    facets: { area: ["siam"], kind: ["show"] },
    flags: ["free"],
    level: 2,
    badges: [{ text: "Evening DJ sets", tone: "plain" }],
    blurb:
      "Four days of dragon shows and pole-climbing lion dances at Banthat Thong, by Chulalongkorn University Centenary Park in 2026, with DJ sets in the evenings. Go in the afternoon with young children. Entry prices were not published.",
    ...lastYear("2026-02-19", "2026-02-22"),
  },
  {
    name: "Lion and dragon dance, then calligraphy",
    venue: "The Peninsula Bangkok, Khlong San",
    when: "Tue 17 Feb · morning dance, evening calligraphy",
    facets: { area: ["river"], kind: ["hotel", "show"] },
    flags: [],
    level: 1,
    blurb:
      "A morning lion and dragon dance in 2026, with calligraphy in the evening. A luxury riverside setting and a calm one. We are asking whether families who are not staying at the hotel can watch.",
    ...lastYear("2026-02-17", "2026-02-17"),
  },
  {
    name: "Family-style buffet lunches",
    venue: "The Westin Grande Sukhumvit",
    when: "Mon 15 to Wed 17 Feb",
    facets: { area: ["sukhumvit"], kind: ["hotel"] },
    flags: [],
    level: 1,
    badges: [{ text: "Prices not published", tone: "plain" }],
    blurb:
      "Family-style Chinese New Year buffet lunches over the three days in 2026. The Thaiger gave no prices, so ring the hotel on 02 207 8000 before you book.",
    ...lastYear("2026-02-15", "2026-02-17"),
  },
  {
    name: "Shrine worship and sago desserts",
    venue: "Poh Teck Tung Foundation, Pom Prap Sattru Phai",
    when: "Mon 16 to Wed 25 Feb · all night on the 16th and 24th",
    facets: { area: ["chinatown"], kind: ["shrine"] },
    flags: ["free"],
    level: 2,
    free: true,
    badges: [{ text: "Late nights", tone: "warn" }],
    blurb:
      "A traditional Chinese shrine open for worship and sago desserts through the festival, with all night openings on the 16th and 24th and a candlelit ceremony at 11pm on the 24th. A fascinating look at the tradition for older children, but the late hours make it a poor fit for toddlers. Incense smoke can be heavy at shrines, so think twice with babies or asthma.",
    ...lastYear("2026-02-16", "2026-02-25"),
  },
];

export const BY_AGE = [
  {
    who: "Toddlers and under 5s",
    title: "A daytime lion dance, indoors",
    picks: [
      "A mall lion dance at CentralWorld or ICONSIAM, early in the day",
      "The Four Seasons Kids Club, if outside families can join",
      "Red envelope giveaways at Siam Paragon",
    ],
  },
  {
    who: "Ages 5 to 8",
    title: "Dragons, drums and crafts",
    picks: [
      "The ICONSIAM dragon-horse procession and fountain show, if it returns",
      "A lucky-symbol craft workshop",
      "Asiatique's riverside space to run around",
    ],
  },
  {
    who: "Ages 9 to 12",
    title: "Chinatown at dusk",
    picks: [
      "Yaowarat's lights and street food, on a weekday around 6pm",
      "Pole-climbing lion dances at Banthat Thong",
      "Handing out their own red envelopes at home",
    ],
  },
  {
    who: "Teens",
    title: "The big night out",
    picks: [
      "Yaowarat after dark, if the full programme runs",
      "Banthat Thong's evening DJ sets",
      "A street food crawl with a budget and a meeting point",
    ],
  },
];

export const TRADITIONS = [
  {
    thai: "ตรุษจีน",
    title: "What Trut Chin is",
    text: "Chinese New Year follows the lunar calendar, so the date moves each year. In Thailand it is called Trut Chin and is celebrated mostly by the large Thai-Chinese community, with family gatherings, offerings to ancestors and gods, and shop closures for a few days. It is not a national public holiday.",
  },
  {
    thai: "วันจ่าย วันไหว้ วันเที่ยว",
    title: "Three days, three jobs",
    text: "Thai-Chinese families traditionally split the festival into a shopping day (wan jai), a worship day (wan wai) and a visiting day (wan tiew). In 2027 that is roughly Thursday 4, Friday 5 and Saturday 6 February. Markets and shops are busiest on the shopping day, and the offerings go out on the worship day.",
  },
  {
    thai: "อั่งเปา",
    title: "Red envelopes (angpao)",
    text: "Married adults give a red envelope of money to children and to unmarried younger relatives, with crisp notes and both hands. Avoid amounts containing a 4, because the word sounds like the word for death. Children are not expected to give back, which they tend to accept gracefully.",
  },
  {
    thai: "เชิดสิงโต",
    title: "Lion dance and dragon dance",
    text: "A lion dance has two performers inside one costume and is meant to chase away bad luck, usually to a thunder of drums and cymbals. A dragon dance needs a whole team carrying poles. Small children often find the noise a lot, so stand to the side first and let them come closer when they are ready.",
  },
  {
    thai: "สีแดงและสีทอง",
    title: "Red and gold",
    text: "Red stands for luck and gold for wealth, so families wear and decorate in both. Many avoid black and white, which are linked with mourning. A red top is all your child needs to blend in.",
  },
  {
    thai: "อาหารมงคล",
    title: "Lucky food",
    text: "Dumplings for wealth, a whole fish for plenty, long noodles for a long life, sticky rice cake for rising fortunes, and oranges or tangerines given in pairs. Offerings of the same foods go on altars on the worship day, and many families eat them afterwards.",
  },
];

export const MAKE_STEPS = [
  { title: "Fold a red envelope", text: "Cut a rectangle of red paper about twice as wide as a banknote. Fold the sides in and the bottom up, then tuck the top flap. Decorate it with a gold pen." },
  { title: "Make a paper lantern", text: "Fold a sheet of red paper in half the long way. Cut slits from the folded edge almost to the top, then unfold, roll it into a tube and tape the ends. Add a paper handle." },
  { title: "Cut a lucky window picture", text: "Fold red paper in half, draw half of a flower, fish or character along the fold, then cut it out and open it. Tape it to a window with the plain side facing out." },
  { title: "Write a wish", text: "Have everyone write a wish for the year on a small slip. Tuck it in an envelope and read them again next New Year." },
];

export const SAFETY_TIPS = [
  { title: "Go early or go on a weekday", text: "Yaowarat is busiest at the weekend and from about 7pm. If you only have a weekend, go when the lights come on, around 6pm, and leave by 8." },
  { title: "Take the train", text: "MRT Wat Mangkon is the nearest station, about a ten minute walk from the lights. Do not drive: the roads around Yaowarat get very congested and parking is scarce." },
  { title: "Use a carrier, not a stroller", text: "The pavements are narrow, stalls spill into them and the crowd is shoulder to shoulder. A baby carrier is far easier." },
  { title: "Agree a meeting point", text: "Pick one before you arrive and write your number on younger children's arms. Streets look alike in the dark." },
  { title: "Watch the incense", text: "Shrines and temples burn a lot of incense, and the smoke is heavy inside. Keep babies and any child with asthma outside, and see our guide to Bangkok's smog season for more." },
  { title: "Bring small notes", text: "Street stalls can struggle to change a thousand baht note, and snacks and red envelopes are small purchases." },
  { title: "Prepare for loud noise", text: "Lion dance drums and cymbals are very loud close up. Ear defenders are worth packing for toddlers." },
];

export const FAQ: { question: string; answer: string }[] = [
  {
    question: "When is Chinese New Year 2027 in Bangkok?",
    answer:
      "Chinese New Year 2027 falls on Saturday 6 February, the start of the Year of the Goat. New Year's Eve is Friday 5 February. Bangkok's celebrations usually run for several days around it, and some venues keep decorations up for weeks.",
  },
  {
    question: "Is Chinese New Year a public holiday in Thailand?",
    answer:
      "No. It is not a national public holiday, so schools and offices are normally open, although many Thai-Chinese businesses close for a few days and some schools mark it with a Chinese culture day. In 2027 the new year falls on a Saturday.",
  },
  {
    question: "Is there a Yaowarat celebration in 2027?",
    answer:
      "We do not know yet. The official Yaowarat celebration for 2026 was cancelled during the national mourning period, although the lights, street food and shops carried on. Check back: we will update this page when the district office or the Tourism Authority of Thailand announces the 2027 plans.",
  },
  {
    question: "Where can I watch a lion dance with kids in Bangkok?",
    answer:
      "In 2026 lion dances ran at CentralWorld, ICONSIAM, Banthat Thong and The Peninsula. A mall is the gentlest place to start, because you can step away from the noise. For 2027 the Four Seasons has announced a lion dance on 5 February.",
  },
  {
    question: "What is a red envelope and how much should I put in it?",
    answer:
      "A red envelope, angpao in Thai, is a gift of money for good luck, given by married adults to children and unmarried younger relatives. Use new notes and give with both hands. The amount matters less than avoiding anything with a 4 in it. A modest note is fine.",
  },
  {
    question: "What should kids wear for Chinese New Year?",
    answer:
      "Red and gold are lucky, so any red top works. Many families avoid black and white. Bring a hat and water, because February is hot, and comfortable shoes for crowded pavements.",
  },
  {
    question: "How crowded is Yaowarat at Chinese New Year?",
    answer:
      "In a normal year it is among the most crowded places in Bangkok, especially at weekends after 7pm. Go on a weekday around 6pm when the lights come on, use MRT Wat Mangkon, and agree a meeting point. Our crowd ratings are estimates, because no venue publishes numbers.",
  },
  {
    question: "Are the 2027 events confirmed?",
    answer:
      "Only one so far. The Four Seasons Bangkok has published its 2027 Chinese New Year programme. Everything else on this page is what ran in 2026 and carries a 2026 label. As venues announce their 2027 plans we update this page and mark the listing 2027 confirmed.",
  },
];
