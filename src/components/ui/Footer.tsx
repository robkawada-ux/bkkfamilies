import Link from "next/link";
import Logo from "./Logo";
import NewsletterSignup from "./NewsletterSignup";

export default function Footer() {
  return (
    <footer className="bg-purple-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Logo size={28} />
              <span className="font-heading text-lg font-bold">BKK Families</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              <span className="font-bold uppercase tracking-wide text-white">Your Bangkok Roadmap.</span> A community of nearly 40,000 expat and Thai
              families sharing resources on schools, activities, and
              healthcare in Bangkok since 2012.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-orange">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li><Link href="/schools" className="hover:text-white">Schools</Link></li>
              <li><Link href="/learning-support" className="hover:text-white">Learning Support</Link></li>
              <li><Link href="/playgroups" className="hover:text-white">Playgroups</Link></li>
              <li><Link href="/activities" className="hover:text-white">Activities</Link></li>
              <li><Link href="/healthcare" className="hover:text-white">Healthcare</Link></li>
              <li><Link href="/healthcare/emergency-numbers" className="hover:text-white">Emergency Numbers</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/newsletter" className="hover:text-white">Newsletter</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-orange">
              Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>info@bkkfamilies.com</li>
              <li>
                <a
                  href="https://line.me/ti/p/~bachsuites"
                  className="hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  LINE: bachsuites
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/groups/395501457186828"
                  className="hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  Bangkok Expat Families on Facebook
                </a>
              </li>
              <li>
                <Link href="/contact#advertise" className="font-semibold text-teal hover:text-white">
                  Advertising Opportunities →
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <NewsletterSignup edition="en" variant="dark" className="mt-10" />
        <div className="mt-6 rounded-xl bg-white/5 px-5 py-4 text-sm text-white/80">
          Also from us:{" "}
          <a href="https://www.phuketfamilies.com" className="font-semibold text-teal hover:text-white">
            Phuket Families
          </a>{" "}
          and{" "}
          <a href="https://www.chiangmaifamilies.com" className="font-semibold text-teal hover:text-white">
            Chiang Mai Families
          </a>
          , schools, camps and family life in Phuket and Chiang Mai.
        </div>
        <div className="mt-6 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} BKK Families. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
