import type { Metadata } from "next";
import BizCard from "@/components/BizCard";

export const metadata: Metadata = {
  title: "Business card",
  description: "Osama Sharaf, Full Stack Engineer. Save my contact in one tap.",
  alternates: { canonical: "/card" },
  robots: { index: false, follow: true },
  openGraph: { title: "Osama Sharaf · Business card", description: "Full Stack Engineer · Save my contact in one tap.", url: "/card", images: [{ url: "/og-card.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <section className="bc-page" aria-label="Business card">
      <BizCard />
      <p className="bc-foot m">Tap “Add to contact” to save my details</p>
    </section>
  );
}
