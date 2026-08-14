import type { Metadata } from "next";
import Image from "next/image";
import { InnerHero, JsonLd, PageCta, PageFrame } from "../marketing-page";
import { pageMetadata, services } from "../lib/site-content";

export const metadata: Metadata = pageMetadata("Auto Body & Collision Repair Services | CEN CAL Collision", "Explore collision repair, auto body repair, paint refinishing, dent and panel repair, and insurance claim assistance in Patterson, California.", "/services");

export default function ServicesPage() {
  return <PageFrame><InnerHero kicker="Repair capabilities" title="Collision services in Patterson." intro="Focused services for damaged exterior panels, finishes, and the collision repair process." image="/images/cencal/shop-corvette.jpg" alt="Vehicles inside the CEN CAL Collision shop" breadcrumbs={[["Home", "/"], ["Services", "/services"]]} />
    <section className="directory-section section-light"><div className="page-shell"><div className="directory-grid">{services.map((service, index) => <article key={service.slug}><div><span>{String(index + 1).padStart(2, "0")}</span><h2>{service.name}</h2><p>{service.description}</p><a href={`/services/${service.slug}`}>View service <span>↗</span></a></div><Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, 40vw" /></article>)}</div></div></section>
    <PageCta /><JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, url: `/services/${service.slug}`, name: service.name })) }} /></PageFrame>;
}
