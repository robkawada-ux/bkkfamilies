import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import NewsletterSignup from "@/components/ui/NewsletterSignup";
import { thMetadata } from "@/lib/i18n";

export const metadata: Metadata = thMetadata({
  title: "จดหมายข่าว BKK Families",
  description: "อีเมลฟรีทุกสองสัปดาห์สำหรับครอบครัวในกรุงเทพฯ กิจกรรมสำหรับครอบครัว แคมป์ปิดเทอม ข่าวโรงเรียน และสถานที่ใหม่ ๆ น่าไป",
  enPath: "/newsletter",
});

const STATUS: Record<string, { tone: string; text: string }> = {
  confirmed: { tone: "bg-teal-50 text-purple-dark", text: "สมัครเรียบร้อยแล้วครับ จดหมายข่าวฉบับถัดไปจะส่งถึงอีเมลของคุณ ขอบคุณครับ" },
  expired: { tone: "bg-orange-50 text-purple-dark", text: "ลิงก์ยืนยันใช้ไม่ได้หรือหมดอายุแล้ว กรุณาสมัครใหม่ด้านล่างครับ" },
  error: { tone: "bg-orange-50 text-purple-dark", text: "ยังสมัครไม่สำเร็จ กรุณาลองใหม่อีกครั้ง หรือส่งอีเมลมาที่ info@bkkfamilies.com" },
};

export default async function ThNewsletterPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const note = status ? STATUS[status] : undefined;
  return (
    <>
      <PageHero eyebrow="ฟรี ทุกสองสัปดาห์" title="จดหมายข่าว BKK Families" subtitle="กิจกรรมและข่าวสารสำหรับครอบครัวในกรุงเทพฯ ส่งตรงถึงอีเมลของคุณ" color="purple" />
      <div className="mx-auto max-w-3xl px-4 py-12">
        {note && <p className={`mb-6 rounded-xl px-5 py-4 text-sm font-semibold ${note.tone}`}>{note.text}</p>}
        <NewsletterSignup edition="th" />
        <ul className="mt-8 space-y-2 text-sm text-slate-700">
          <li>• กิจกรรมสำหรับครอบครัวและที่เที่ยวในช่วงสัปดาห์ข้างหน้า</li>
          <li>• แคมป์ปิดเทอมและกิจกรรมก่อนที่นั่งจะเต็ม</li>
          <li>• ข่าวโรงเรียน วันเปิดบ้าน และปฏิทินการศึกษา</li>
          <li>• เคล็ดลับดี ๆ จากชุมชนครอบครัวในกรุงเทพฯ</li>
        </ul>
        <p className="mt-6 text-xs text-slate-500">
          เราใช้ชื่อและอีเมลของคุณเพื่อส่งจดหมายข่าวนี้เท่านั้น ทุกฉบับมีลิงก์ยกเลิกการรับข่าว{" "}
          <a href="/newsletter" lang="en" hrefLang="en" className="font-semibold text-purple underline">
            English edition
          </a>
        </p>
      </div>
    </>
  );
}
