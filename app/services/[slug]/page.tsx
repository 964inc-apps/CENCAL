import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHero, JsonLd, PageCta, PageFrame } from "../../marketing-page";
import { business, getService, pageMetadata, services } from "../../lib/site-content";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMetadata(service.title, service.description, `/services/${service.slug}`, service.image) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  const faqSchema = { "@type": "FAQPage", mainEntity: service.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };
  const breadcrumbSchema = { "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Services", "/services"], [service.name, path]].map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })) };
  return <PageFrame><InnerHero kicker={service.kicker} title={service.name} intro={service.intro} image={service.image} alt={service.alt} breadcrumbs={[["Home", "/"], ["Services", "/services"], [service.name, path]]} />
    <section className="service-detail section-light"><div className="page-shell detail-grid"><article><p className="section-kicker">What to expect</p><h2>A repair plan built around the vehicle.</h2><p>{service.detail}</p><p>Visit {business.address}, or start online with clear photos of the damage.</p><a className="button button-outline-dark" href="/estimate">Send damage photos <span>↗</span></a></article><aside><p className="section-kicker">Repair process</p><ol>{service.steps.map(([title, copy], index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></aside></div></section>
    <section className="faq-section"><div className="page-shell"><p className="section-kicker">Common questions</p><h2>{service.name} FAQs</h2><div className="faq-list">{service.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>
    <PageCta /><JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "Service", name: service.name, serviceType: service.name, provider: { "@type": "AutoBodyShop", name: business.name, telephone: business.phoneHref, address: business.address }, areaServed: { "@type": "City", name: "Patterson" }, url: path }, breadcrumbSchema, faqSchema] }} /></PageFrame>;
}
