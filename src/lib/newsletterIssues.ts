// The family newsletter's issues, newest last. Every other Wednesday (Rob, 28 Dec 2026).
//
// HOW AN ISSUE GOES OUT
// 1. Claude adds the next issue here (English and Thai) in a pull request. The Vercel preview of the PR
//    shows each edition at /api/newsletter/view?issue=<number>&edition=en (or th).
// 2. Rob reads it and merges. Nothing is sent by merging.
// 3. Each morning (8am Bangkok) /api/newsletter/drafts makes a Resend broadcast DRAFT for every issue whose
//    sendOn is within the next 10 days, one per edition, to the EN or TH segment, and emails Rob that the
//    drafts are ready. If the issue text changes before sending, the next run updates the draft.
// 4. Rob opens Resend > Broadcasts, can "Send test" to himself, then presses Send (or schedules it).
//    The code never sends a broadcast itself.
//
// WRITING RULES
// - Facts only from our own listings or the organiser's page; if a time or price isn't published, say so.
// - Site links can be written as paths ("/camps"); they get the full address and a utm tag automatically.
// - Thai edition: written as Rob (ครับ). Mark links to English-only pages with (ภาษาอังกฤษ).
// - No em dashes. Plain words. Each item a few sentences at most.

export interface IssueItem {
  /** Short date line in orange above the title, e.g. "Saturday 9 January". */
  when?: string;
  title: string;
  text: string;
  /** A path on bkkfamilies.com ("/camps") or a full address. */
  url?: string;
  linkText?: string;
}

export interface IssueSection {
  heading: string;
  items: IssueItem[];
}

export interface EditionContent {
  subject: string;
  /** The grey line email apps show after the subject. */
  preview: string;
  intro: string[];
  sections: IssueSection[];
  outro?: string[];
}

export interface Issue {
  number: number;
  /** Planned send day, Bangkok date (YYYY-MM-DD). Drafts are made up to 10 days before. */
  sendOn: string;
  en?: EditionContent;
  th?: EditionContent;
}

export const ISSUES: Issue[] = [
  {
    number: 1,
    sendOn: "2027-01-06",
    en: {
      subject: "Children's Day this Saturday, and what's on for Bangkok families",
      preview: "Free days out on 9 January, smog season, Chinese New Year and new places for kids.",
      intro: [
        "Welcome to the first BKK Families newsletter. Every other Wednesday I'll send a short round-up of what's on for kids in Bangkok, school news worth knowing, and new places we've added to the site. You can unsubscribe any time.",
        "Our two kids grew up in Bangkok and spent eight years in international schools here, so most of what goes in is the kind of thing I wish someone had told us.",
      ],
      sections: [
        {
          heading: "This fortnight",
          items: [
            {
              when: "Saturday 9 January",
              title: "National Children's Day",
              text: "Thailand celebrates Children's Day on the second Saturday of January. Government buildings, museums and military bases traditionally open to children for the day with free entry and activities, and many malls and restaurants run kids' offers. Programmes usually come out in the first week of January, so check the venue's own page before you go, and expect crowds.",
              url: "/activities",
              linkText: "More days out in our activities directory",
            },
            {
              when: "Saturday 9 January",
              title: "Kid Rave at Carroll Prep",
              text: "A one-day party at the school with games, activities and music. Children of all ages and whole families are welcome. The time and price aren't published yet, so ask the school on LINE @carrollprep or call 02 954 2168.",
              url: "/camps",
              linkText: "See it in our camps directory",
            },
            {
              when: "January to March",
              title: "Smog season is here",
              text: "PM2.5 usually peaks in Bangkok between January and March. Our guide covers why the AQI number you're reading may not mean what you think, how to size an air purifier for a child's bedroom, and the mask fit problem nobody mentions.",
              url: "/blog/bangkok-smog-season-kids",
              linkText: "Read the smog season guide",
            },
          ],
        },
        {
          heading: "Coming up",
          items: [
            {
              when: "Saturday 6 February",
              title: "Chinese New Year",
              text: "The Year of the Goat starts on Saturday 6 February. Our guide to Yaowarat and the family-friendly celebrations around town is updated as venues announce their 2027 plans.",
              url: "/blog/chinese-new-year-in-bangkok-with-kids",
              linkText: "Chinese New Year with kids",
            },
            {
              when: "February and March",
              title: "Spring half terms don't line up",
              text: "There's no single spring break this year. St Andrews takes mid February, King's late February and Patana late March around Easter. Check your own school's dates before you book a trip or a camp.",
              url: "/school-breaks",
              linkText: "School break dates",
            },
          ],
        },
        {
          heading: "New on BKK Families",
          items: [
            {
              title: "Fred Astaire Dance Studios, Wireless Road",
              text: "A new studio teaching Hip Hop and ballroom and Latin to 7 to 12 year olds, with Jazz, K-Pop and Popping too, and social dancing for parents.",
              url: "/activities/fred-astaire-dance-studios-bangkok",
              linkText: "See the listing",
            },
            {
              title: "HealthDeliver clinics and learning assessments",
              text: "Three small clinics in Asoke, Phrom Phong and Sathorn for adults and children aged six and up, plus learning assessments with clinical psychologist Dr Jay Sirikietsoong.",
              url: "/learning-support/healthdeliver-learning-assessments",
              linkText: "See the listing",
            },
          ],
        },
      ],
      outro: ["Running an event, a new class or a camp that families should know about? Just reply to this email."],
    },
    th: {
      subject: "วันเด็กเสาร์นี้ และกิจกรรมสำหรับครอบครัวในกรุงเทพฯ",
      preview: "วันเด็ก 9 มกราคม ฝุ่น PM2.5 ตรุษจีน และที่เที่ยวใหม่สำหรับเด็ก",
      intro: [
        "ยินดีต้อนรับสู่จดหมายข่าว BKK Families ฉบับแรกครับ ทุกสองสัปดาห์ในวันพุธ ผมจะส่งสรุปสั้นๆ เรื่องกิจกรรมสำหรับเด็กในกรุงเทพฯ ข่าวโรงเรียนที่น่ารู้ และสถานที่ใหม่ที่เราเพิ่มในเว็บไซต์ ยกเลิกการรับได้ทุกเมื่อครับ",
        "ผมชื่อ Rob ลูกสองคนของผมโตที่กรุงเทพฯ และผมยังดูแล English Gang โรงเรียนสอนภาษาอังกฤษออนไลน์สำหรับเด็กไทยด้วยครับ",
      ],
      sections: [
        {
          heading: "สองสัปดาห์นี้",
          items: [
            {
              when: "เสาร์ 9 มกราคม",
              title: "วันเด็กแห่งชาติ",
              text: "หน่วยงานราชการ พิพิธภัณฑ์ และฐานทัพหลายแห่งมักเปิดให้เด็กๆ เข้าชมฟรีพร้อมกิจกรรม ห้างและร้านอาหารหลายแห่งก็มีโปรโมชั่นสำหรับเด็ก กำหนดการมักประกาศในสัปดาห์แรกของเดือนมกราคม ควรเช็กกับสถานที่ก่อนไป และเตรียมใจว่าคนจะเยอะครับ",
              url: "/th/activities",
              linkText: "ดูกิจกรรมสำหรับเด็กอื่นๆ",
            },
            {
              when: "เสาร์ 9 มกราคม",
              title: "Kid Rave ที่ Carroll Prep",
              text: "ปาร์ตี้สำหรับเด็กหนึ่งวันที่โรงเรียน มีเกม กิจกรรม และดนตรี เด็กทุกวัยและทั้งครอบครัวมาร่วมได้ ยังไม่ประกาศเวลาและราคา สอบถามโรงเรียนทาง LINE @carrollprep หรือโทร 02 954 2168",
              url: "/th/camps",
              linkText: "ดูในไดเรกทอรีแคมป์",
            },
            {
              when: "มกราคมถึงมีนาคม",
              title: "ฝุ่น PM2.5 กลับมาแล้ว",
              text: "ค่าฝุ่นในกรุงเทพฯ มักสูงที่สุดช่วงมกราคมถึงมีนาคม บทความของเราอธิบายว่าทำไมตัวเลข AQI ที่เห็นอาจไม่ได้หมายความอย่างที่คิด วิธีเลือกเครื่องฟอกอากาศให้พอดีกับห้องนอนลูก และปัญหาหน้ากากที่ไม่แนบกับหน้าเด็ก",
              url: "/blog/bangkok-smog-season-kids",
              linkText: "อ่านบทความ (ภาษาอังกฤษ)",
            },
          ],
        },
        {
          heading: "เร็วๆ นี้",
          items: [
            {
              when: "เสาร์ 6 กุมภาพันธ์",
              title: "ตรุษจีน 2570",
              text: "ตรุษจีนปีนี้ตรงกับวันเสาร์ที่ 6 กุมภาพันธ์ คู่มือเที่ยวเยาวราชและงานฉลองที่เหมาะกับครอบครัวของเราจะอัปเดตเมื่อแต่ละที่ประกาศกำหนดการ",
              url: "/blog/chinese-new-year-in-bangkok-with-kids",
              linkText: "อ่านคู่มือ (ภาษาอังกฤษ)",
            },
            {
              when: "กุมภาพันธ์และมีนาคม",
              title: "ปิดเทอมเล็กโรงเรียนนานาชาติไม่ตรงกัน",
              text: "ปีนี้ไม่มีช่วงปิดเทอมเดียวกัน St Andrews ปิดกลางเดือนกุมภาพันธ์ King's ปิดปลายเดือนกุมภาพันธ์ และ Patana ปิดปลายเดือนมีนาคมช่วงอีสเตอร์ ถ้าลูกเรียนโรงเรียนนานาชาติ เช็กวันของโรงเรียนก่อนจองเที่ยวหรือแคมป์นะครับ",
              url: "/school-breaks",
              linkText: "ดูวันปิดเทอม (ภาษาอังกฤษ)",
            },
          ],
        },
        {
          heading: "ใหม่บน BKK Families",
          items: [
            {
              title: "Fred Astaire Dance Studios ถนนวิทยุ",
              text: "สตูดิโอใหม่ สอน Hip Hop และบอลรูมกับละตินให้เด็ก 7 ถึง 12 ขวบ มี Jazz, K-Pop และ Popping ด้วย และมีคลาสลีลาศสำหรับคุณพ่อคุณแม่",
              url: "/th/activities/fred-astaire-dance-studios-bangkok",
              linkText: "ดูรายละเอียด",
            },
            {
              title: "คลินิก HealthDeliver และการประเมินการเรียนรู้",
              text: "คลินิกเล็กสามสาขาที่อโศก พร้อมพงษ์ และสาทร สำหรับผู้ใหญ่และเด็กอายุหกขวบขึ้นไป และการประเมินการเรียนรู้กับนักจิตวิทยาคลินิก Dr Jay Sirikietsoong",
              url: "/learning-support/healthdeliver-learning-assessments",
              linkText: "ดูรายละเอียด (ภาษาอังกฤษ)",
            },
          ],
        },
      ],
      outro: ["มีกิจกรรม คลาสใหม่ หรือแคมป์ที่อยากให้ครอบครัวอื่นรู้? ตอบกลับอีเมลนี้ได้เลยครับ"],
    },
  },
];

/** Bangkok date as YYYY-MM-DD. */
export function bangkokDate(d = new Date()): string {
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Bangkok" });
}

/** Issues to have drafts for today: send day from today up to 10 days ahead. */
export function issuesDue(today: string, issues = ISSUES): Issue[] {
  const ahead = new Date(`${today}T00:00:00Z`);
  ahead.setUTCDate(ahead.getUTCDate() + 10);
  const last = ahead.toISOString().slice(0, 10);
  return issues.filter((i) => i.sendOn >= today && i.sendOn <= last);
}

export function getIssue(n: number): Issue | undefined {
  return ISSUES.find((i) => i.number === n);
}
