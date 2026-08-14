import type { Metadata } from "next";
import { InnerHero, JsonLd, PageCta, PageFrame } from "../marketing-page";
import { pageMetadata } from "../lib/site-content";

const guides = [
  ["What to photograph after a collision", "Take a wide photo of the full vehicle and its position, then closer photos of each damaged area. Include panel gaps and nearby lamps. Avoid photographing people, registration papers, insurance cards, or other sensitive information."],
  ["Before driving a damaged vehicle", "Look for loose panels, rubbing tires, leaking fluid, broken lamps, damaged glass, warning lights, or anything that affects steering and visibility. When in doubt, call the shop before driving."],
  ["Starting an insurance repair conversation", "You can contact the repair shop before or after opening a claim. If you have them, keep the insurer name, claim number, adjuster name, and adjuster phone available. Policy and coverage questions should go to the insurer."],
  ["What an online estimate request can do", "Photos and vehicle details help the shop understand visible damage and plan a follow-up. They do not replace every in-person inspection and are not a final repair price, authorization, or insurance decision."],
];

export const metadata: Metadata = pageMetadata("Collision Repair Resources | CEN CAL Collision", "Practical guidance for damage photos, damaged-vehicle safety, insurance repair conversations, and online estimate requests.", "/resources", "/images/cencal/paint-finish.jpg");

export default function ResourcesPage() {
  return <PageFrame><InnerHero kicker="Helpful repair guidance" title="Collision repair resources." intro="Straightforward information for the first decisions after vehicle damage—written for people, not generated as thin search pages." image="/images/cencal/paint-finish.jpg" alt="Fresh vehicle finish inside the CEN CAL Collision paint booth" breadcrumbs={[["Home", "/"], ["Resources", "/resources"]]} />
    <section className="resources-section section-light"><div className="page-shell"><div className="resource-grid">{guides.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h2>{title}</h2><p>{copy}</p></article>)}</div><div className="resource-note"><p className="section-kicker">A focused library</p><h2>Useful topics will be expanded when the shop has real information to add.</h2><p>CEN CAL is not publishing dozens of near-duplicate articles or city pages. Future resources should answer a distinct customer question and be reviewed for accuracy before they are indexed.</p></div></div></section><PageCta />
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "/" }, { "@type": "ListItem", position: 2, name: "Resources", item: "/resources" }] }, { "@type": "ItemList", name: "Collision repair resources", itemListElement: guides.map(([name], index) => ({ "@type": "ListItem", position: index + 1, name })) }] }} /></PageFrame>;
}
