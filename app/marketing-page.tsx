import Image from "next/image";
import { SiteFooter } from "./site-footer";
import { MobileActionBar, SiteHeader } from "./site-client";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function InnerHero({ kicker, title, intro, image, alt, breadcrumbs }: { kicker: string; title: string; intro: string; image: string; alt: string; breadcrumbs: Array<[string, string]> }) {
  return (
    <section className="inner-hero">
      <Image src={image} alt={alt} fill priority sizes="100vw" />
      <div className="inner-hero-content page-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">{breadcrumbs.map(([label, href], index) => <span key={href}>{index > 0 && <b>/</b>}<a href={href}>{label}</a></span>)}</nav>
        <p className="section-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}

export function PageCta({ title = "Ready to start your repair?", copy = "Send vehicle details and damage photos privately, or call the Patterson shop." }: { title?: string; copy?: string }) {
  return (
    <section className="page-cta"><div className="page-shell"><div><p className="section-kicker">Get an estimate</p><h2>{title}</h2><p>{copy}</p></div><div><a className="button button-primary" href="/estimate">Start estimate <span>↗</span></a><a className="button button-secondary" data-event="call_click" href="tel:+12098943889">Call (209) 894-3889</a></div></div></section>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return <><SiteHeader /><main>{children}</main><SiteFooter /><MobileActionBar /></>;
}
