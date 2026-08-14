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
        <p>This website does not transmit an estimate request automatically. Information entered into the estimate form stays in your browser until you choose to send the prepared details by text or contact CEN CAL Collision by phone.</p>
        <h2>Information you choose to share</h2>
        <p>If you call, text, or otherwise contact CEN CAL Collision, the shop may receive the contact, vehicle, damage, and photo information you provide. That information is used to respond to your inquiry and support the repair process.</p>
        <h2>Third-party services</h2>
        <p>The site links to Google Maps, Instagram, and public review sources. Those services apply their own privacy policies when you visit them.</p>
        <h2>Questions</h2>
        <p>For privacy questions, call CEN CAL Collision at <a href="tel:+12098943889">(209) 894-3889</a>.</p>
      </article>
    </main>
  );
}
