import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility | CEN CAL Collision",
  description: "Accessibility information for the CEN CAL Collision website.",
  openGraph: { title: "Accessibility | CEN CAL Collision", description: "Accessibility information for the CEN CAL Collision website.", images: [] },
  twitter: { title: "Accessibility | CEN CAL Collision", description: "Accessibility information for the CEN CAL Collision website.", images: [] },
};

export default function AccessibilityPage() {
  return (
    <main className="legal-page">
      <article className="legal-shell">
        <Link href="/">← Back to CEN CAL Collision</Link>
        <h1>Accessibility</h1>
        <p>CEN CAL Collision wants every visitor to be able to learn about services, view repair work, and contact the shop.</p>
        <h2>Our approach</h2>
        <ul>
          <li>Semantic headings, labels, and descriptive image text</li>
          <li>Keyboard-accessible navigation and form controls</li>
          <li>High-contrast text and visible focus indicators</li>
          <li>Reduced-motion support for visitors who request it</li>
          <li>Responsive layouts with touch-friendly controls</li>
        </ul>
        <h2>Need assistance?</h2>
        <p>If you have difficulty using this website or need information in another format, call CEN CAL Collision at <a href="tel:+12098943889">(209) 894-3889</a>.</p>
      </article>
    </main>
  );
}
