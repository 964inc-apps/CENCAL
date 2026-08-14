import type { Metadata } from "next";

export const business = {
  name: "CEN CAL Collision",
  phoneDisplay: "(209) 894-3889",
  phoneHref: "+12098943889",
  street: "305 S First Street",
  city: "Patterson",
  region: "CA",
  postalCode: "95363",
  address: "305 S First Street, Patterson, CA 95363",
  instagram: "https://www.instagram.com/cencalcollision/",
  directions: "https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363",
};

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  kicker: string;
  intro: string;
  detail: string;
  image: string;
  alt: string;
  steps: Array<[string, string]>;
  faqs: Array<[string, string]>;
};

export const services: Service[] = [
  {
    slug: "collision-repair",
    name: "Collision Repair",
    title: "Collision Repair in Patterson, CA | CEN CAL Collision",
    description: "Collision damage assessment, body repair, refinishing, and a clear repair process at CEN CAL Collision in Patterson, California.",
    kicker: "Complete collision service",
    intro: "Collision damage is not always limited to what you can see from the outside. CEN CAL begins with a careful look at the affected areas, then maps the body, panel, structural, and finish work the vehicle may need.",
    detail: "The goal is a straightforward repair plan and consistent communication from the first assessment through final inspection. Bring the vehicle to the Patterson shop or send photos first so the team can understand the visible damage and recommend the next step.",
    image: "/images/cencal/body-assessment.jpg",
    alt: "Collision damage being assessed at CEN CAL Collision in Patterson",
    steps: [["Damage assessment", "Review visible impact areas and discuss how the collision occurred."], ["Repair planning", "Identify the body, panel, structural, and refinishing work the vehicle may require."], ["Repair & finish", "Complete the appropriate repair work and restore the exterior finish."], ["Final inspection", "Check repaired areas before the vehicle is returned."]],
    faqs: [["Can I send photos before visiting?", "Yes. Use the online estimate request to send clear exterior and close-up photos privately."], ["Do you repair both minor and major collision damage?", "The shop assesses damage ranging from smaller body impacts to more involved collision repairs and explains the appropriate next step."], ["Can CEN CAL help with an insurance claim?", "Yes. The team can help organize repair information and communicate about the repair process without claiming a preferred relationship with any insurer."], ["Where is the shop?", "CEN CAL Collision is at 305 S First Street in Patterson, California."]],
  },
  {
    slug: "auto-body-repair",
    name: "Auto Body Repair",
    title: "Auto Body Repair in Patterson, CA | CEN CAL Collision",
    description: "Professional bumper, fender, door, and exterior body repair at CEN CAL Collision in Patterson, California.",
    kicker: "Exterior body work",
    intro: "Dents, scrapes, creases, and collision damage can affect more than one exterior component. CEN CAL evaluates the damaged area in context, including nearby panels, trim, lamps, and alignment points.",
    detail: "The team repairs or replaces appropriate exterior components, prepares surfaces carefully, and coordinates refinishing when needed. The process is built around fit, finish, and a clear explanation of the work—not a one-size-fits-all recommendation.",
    image: "/images/cencal/service-truck.jpg",
    alt: "Utility truck receiving auto body work inside CEN CAL Collision",
    steps: [["Inspect", "Identify affected panels, trim, lamps, and attachment points."], ["Plan", "Determine which components can be repaired and which may require replacement."], ["Restore", "Complete body work and surface preparation for the affected area."], ["Verify", "Review panel fit and exterior appearance after the repair."]],
    faqs: [["What exterior parts can you assess?", "CEN CAL evaluates damage to areas such as bumpers, fenders, doors, quarter panels, hoods, and related exterior components."], ["Does body repair include paint?", "When a repaired area requires refinishing, paint preparation and color matching can be included in the repair plan."], ["Should I drive a vehicle with loose body panels?", "If a panel, lamp, or bumper is loose or affects safe operation, call the shop before driving it."], ["How do I start?", "Send photos through the estimate page or call the Patterson shop at (209) 894-3889."]],
  },
  {
    slug: "paint-refinishing",
    name: "Paint & Refinishing",
    title: "Automotive Paint Refinishing in Patterson, CA | CEN CAL Collision",
    description: "Automotive paint preparation, refinishing, and color matching at CEN CAL Collision in Patterson, California.",
    kicker: "Paint & color matching",
    intro: "A strong finish begins before color is applied. CEN CAL prepares repaired surfaces, evaluates the surrounding finish, and plans refinishing for a cohesive appearance across the affected area.",
    detail: "Paint work may be part of a collision repair or a focused exterior repair. The exact approach depends on the panel condition, previous finish, color, and neighboring areas. The team explains what the vehicle needs after inspection.",
    image: "/images/cencal/paint-refinishing.jpg",
    alt: "Technician refinishing a blue vehicle in the CEN CAL paint booth",
    steps: [["Surface preparation", "Prepare repaired areas and create a consistent base for refinishing."], ["Color evaluation", "Review the vehicle color and adjacent panels before application."], ["Refinishing", "Apply the planned color and finish in the controlled work area."], ["Finish review", "Inspect appearance and consistency after curing."]],
    faqs: [["Can you match my vehicle's existing color?", "Color matching is part of the refinishing process. The final plan depends on the existing finish and the panels involved."], ["Is paint work included after body repair?", "If a repaired panel requires refinishing, that work can be included in the collision repair plan."], ["Can you quote paint work from one photo?", "Photos help with an initial review, but an in-person inspection may be needed to understand surface condition and prior paintwork."], ["Where can I see examples?", "The homepage gallery and CEN CAL Instagram show authentic shop-process and finished-vehicle photography."]],
  },
  {
    slug: "dent-panel-repair",
    name: "Dent & Panel Repair",
    title: "Dent & Panel Repair in Patterson, CA | CEN CAL Collision",
    description: "Dent and exterior panel damage assessment and repair at CEN CAL Collision in Patterson, California.",
    kicker: "Panel damage repair",
    intro: "A dent can stretch metal, distort a body line, affect the neighboring panel gap, or damage the finish. CEN CAL looks at the full affected area before recommending how to restore it.",
    detail: "Depending on the location and condition, the repair may involve metal work, panel repair or replacement, surface preparation, and refinishing. An inspection helps the team choose an approach suited to the vehicle rather than treating every dent the same way.",
    image: "/images/cencal/paint-booth.jpg",
    alt: "Vehicle panels prepared for repair at CEN CAL Collision",
    steps: [["Evaluate the dent", "Check depth, location, body lines, panel access, and finish damage."], ["Choose an approach", "Plan panel repair or replacement based on the condition of the affected area."], ["Repair the panel", "Restore the form of the panel and prepare the surface as needed."], ["Complete the finish", "Refinish affected areas when the paint has been damaged."]],
    faqs: [["Can every dent be repaired the same way?", "No. Location, depth, metal condition, access, and paint damage all influence the repair method."], ["Do you assess damaged bumpers too?", "Yes. The team can assess bumper and related exterior damage as part of the body repair process."], ["Will a dent repair require refinishing?", "It may. If the finish is cracked, scraped, or disturbed during repair, refinishing can be included in the plan."], ["Can I upload several angles?", "Yes. The estimate form accepts up to 10 JPEG or PNG photos, including wider views and close-ups."]],
  },
  {
    slug: "insurance-claims",
    name: "Insurance Claim Assistance",
    title: "Collision Insurance Claim Help in Patterson, CA | CEN CAL Collision",
    description: "Practical help with collision repair documentation and insurer communication from CEN CAL Collision in Patterson, California.",
    kicker: "Repair claim support",
    intro: "An insurance claim adds calls, documents, and decisions to an already stressful collision. CEN CAL helps keep the repair side organized by gathering vehicle and damage information and communicating clearly about planned work.",
    detail: "You can start before or after opening a claim. Bring the insurer and claim details you have, but do not delay contacting the shop if those details are not available yet. CEN CAL does not claim a preferred-provider relationship with any insurance company.",
    image: "/images/cencal/finished-silverado.jpg",
    alt: "Completed silver Chevrolet truck outside CEN CAL Collision",
    steps: [["Share claim details", "Provide the carrier, claim number, and adjuster contact when available."], ["Document damage", "Send photos and vehicle details or arrange an in-person assessment."], ["Coordinate the repair", "Keep the repair information organized as insurer communication progresses."], ["Stay informed", "Receive clear updates about the repair process and next steps."]],
    faqs: [["Do I need a claim number before contacting CEN CAL?", "No. You can start the repair conversation and add claim information when it becomes available."], ["Does CEN CAL work for my insurance company?", "CEN CAL serves the vehicle owner and does not claim a preferred relationship with any insurer."], ["What insurance information should I share?", "If available, share the insurer, claim number, adjuster name, and adjuster phone. Do not upload insurance cards or other sensitive documents as damage photos."], ["Can I choose the repair shop?", "Repair-shop choice can depend on your circumstances and policy. Ask your insurer about your policy, and contact CEN CAL about the repair process."]],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function pageMetadata(title: string, description: string, path: string, image = "/og.png"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: business.name, locale: "en_US", url: path, title, description, images: [{ url: image, alt: `${business.name} in Patterson, California` }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function businessJsonLd(origin: string) {
  const url = `${origin}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${url}#organization`, name: business.name, url, logo: `${origin}/images/cencal/cencal-logo.jpg`, sameAs: [business.instagram] },
      { "@type": "AutoBodyShop", "@id": `${url}#autobodyshop`, name: business.name, url, image: `${origin}/og.png`, telephone: business.phoneHref, address: { "@type": "PostalAddress", streetAddress: business.street, addressLocality: business.city, addressRegion: business.region, postalCode: business.postalCode, addressCountry: "US" }, openingHoursSpecification: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${day}`, opens: "08:00", closes: "17:00" })), sameAs: [business.instagram], parentOrganization: { "@id": `${url}#organization` } },
    ],
  };
}
