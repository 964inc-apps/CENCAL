import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | CEN CAL Collision",
  description: "Privacy information for the CEN CAL Collision website.",
  openGraph: { title: "Privacy Policy | CEN CAL Collision", description: "Privacy information for the CEN CAL Collision website.", images: [] },
  twitter: { title: "Privacy Policy | CEN CAL Collision", description: "Privacy information for the CEN CAL Collision website.", images: [] },
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <article className="legal-shell">
        <Link href="/">← Back to CEN CAL Collision</Link>
        <h1>Privacy policy</h1>
        <p><strong>Last updated: August 13, 2026</strong></p>
        <p>The dedicated estimate form transmits the contact, vehicle, damage, insurance, and photo information you choose to submit so CEN CAL Collision can review and respond to your request. The shorter homepage form only prepares details for you to send by text or discuss by phone.</p>
        <h2>Information you choose to share</h2>
        <p>If you submit the estimate form, call, text, or otherwise contact CEN CAL Collision, the shop may receive the contact, vehicle, damage, claim, and photo information you provide. That information is used to respond to your inquiry and support the repair process. Estimate photos are stored privately and are not presented through a public website gallery.</p>
        <h2>Photo guidance</h2>
        <p>Upload only vehicle-damage photos needed for the estimate request. Do not include people, insurance cards, registration documents, license records, financial information, or other sensitive documents in an image.</p>
        <h2>Third-party services</h2>
        <p>The site links to Google Maps, Instagram, and public review sources. Those services apply their own privacy policies when you visit them.</p>
        <h2>Questions</h2>
        <p>For privacy questions, call CEN CAL Collision at <a href="tel:+12098943889">(209) 894-3889</a>.</p>
      </article>
    </main>
  );
}
