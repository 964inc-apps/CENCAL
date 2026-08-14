import Image from "next/image";
import { EstimateForm, MobileActionBar, SiteHeader } from "./site-client";

const services = [
  {
    number: "01",
    title: "Collision Repair",
    description: "Professional repair planning and body work for vehicles damaged in minor or major collisions.",
    image: "/images/cencal/body-assessment.jpg",
    alt: "Collision damage being assessed at CEN CAL Collision",
  },
  {
    number: "02",
    title: "Body & Panel Repair",
    description: "Careful repair of bumpers, fenders, doors, panels, and other exterior body components.",
    image: "/images/cencal/service-truck.jpg",
    alt: "Utility truck body work at the CEN CAL shop",
  },
  {
    number: "03",
    title: "Paint & Refinishing",
    description: "Professional paint preparation, refinishing, and color matching for a cohesive finish.",
    image: "/images/cencal/paint-refinishing.jpg",
    alt: "Technician refinishing a blue vehicle in the CEN CAL paint booth",
  },
  {
    number: "04",
    title: "Frame & Structural",
    description: "Measured structural and framework repairs aligned to the vehicle&apos;s repair requirements.",
    image: "/images/cencal/paint-booth.jpg",
    alt: "Vehicle prepared for repair inside the CEN CAL paint booth",
  },
  {
    number: "05",
    title: "Insurance Assistance",
    description: "Straightforward help navigating repair documentation and communication with your carrier.",
    image: "/images/cencal/finished-silverado.jpg",
    alt: "Finished silver Chevrolet truck outside CEN CAL Collision",
  },
  {
    number: "06",
    title: "Pickup & Delivery",
    description: "Ask the team about pickup and delivery options available for your repair situation.",
    image: "/images/cencal/finished-ford.jpg",
    alt: "Finished blue Ford truck at CEN CAL Collision",
  },
];

const gallery = [
  { image: "/images/cencal/finished-buick.jpg", alt: "Finished gray Buick outside the CEN CAL Collision shop", label: "Finished Repair", className: "gallery-wide", href: "https://www.instagram.com/cencalcollision/p/DO9g3NOEpV4/" },
  { image: "/images/cencal/shop-corvette.jpg", alt: "Yellow Corvette inside the CEN CAL Collision shop", label: "Shop Process", className: "gallery-tall", href: "https://www.instagram.com/cencalcollision/reel/DYh9kCXI6yM/" },
  { image: "/images/cencal/paint-finish.jpg", alt: "Freshly refinished vehicle panel in the paint booth", label: "Paint Finish", className: "", href: "https://www.instagram.com/cencalcollision/reel/DXzc4-0oJgI/" },
  { image: "/images/cencal/classic-ford.jpg", alt: "Glossy red classic Ford truck after body work", label: "Custom Body Work", className: "", href: "https://www.instagram.com/cencalcollision/p/DZNmoqPmox7/" },
  { image: "/images/cencal/finished-supra.jpg", alt: "White Toyota Supra photographed after service", label: "Finished Vehicle", className: "gallery-wide", href: "https://www.instagram.com/cencalcollision/p/DbTrULCj0I_/" },
];

function SectionHeading({ kicker, title, copy, light = false }: { kicker: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <p className="section-kicker"><span />{kicker}</p>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    name: "CEN CAL Collision",
    telephone: "+1-209-894-3889",
    address: {
      "@type": "PostalAddress",
      streetAddress: "305 S First Street",
      addressLocality: "Patterson",
      addressRegion: "CA",
      postalCode: "95363",
      addressCountry: "US",
    },
    openingHoursSpecification: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens: "08:00",
      closes: "17:00",
    })),
    sameAs: ["https://www.instagram.com/cencalcollision/"],
  };

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <Image className="hero-image" src="/images/cencal/finished-buick.jpg" alt="A completed vehicle outside the CEN CAL Collision shop in Patterson" fill priority sizes="100vw" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content page-shell">
            <p className="eyebrow"><span /> Patterson&apos;s collision repair specialists</p>
            <h1 id="hero-title">Collision repair.<br /><em>Done right.</em></h1>
            <p className="hero-copy">Precision repairs. Quality workmanship. Local service you can trust in Patterson, California.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#estimate">Get an estimate <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="#work">View our work</a>
            </div>
            <p className="location-line">305 S First Street <b>•</b> Patterson, CA</p>
          </div>
          <div className="hero-rail" aria-hidden="true"><span>01</span><i /></div>
        </section>

        <section className="trust-strip" aria-label="Core collision repair services">
          {[
            ["01", "Collision Repair"],
            ["02", "Auto Body Repair"],
            ["03", "Paint Refinishing"],
            ["04", "Claim Assistance"],
          ].map(([number, label]) => (
            <div className="trust-item" key={label}>
              <span>{number}</span><i aria-hidden="true" /><strong>{label}</strong>
            </div>
          ))}
        </section>

        <section className="about section-light" id="about">
          <div className="page-shell about-grid">
            <div className="about-image-wrap reveal-image">
              <Image src="/images/cencal/finished-buick.jpg" alt="Completed Buick repair outside the CEN CAL Collision shop" fill sizes="(max-width: 900px) 100vw, 48vw" />
              <div className="image-badge"><strong>305</strong><span>S First St.<br />Patterson</span></div>
            </div>
            <div className="about-copy">
              <SectionHeading kicker="CEN CAL Collision" title="Built around quality." />
              <div className="red-rule" />
              <p>CEN CAL Collision provides professional collision and auto body repair for drivers in Patterson and across the surrounding Central Valley. Every repair starts with a careful assessment, a clear plan, and direct communication.</p>
              <p>From body and framework to paint and refinishing, the team focuses on getting the details right so your vehicle looks right, fits right, and is ready for the road.</p>
              <a className="text-link" href="#why">About CEN CAL <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="services section-light" id="services">
          <div className="page-shell">
            <div className="heading-row">
              <SectionHeading kicker="What we do" title="Collision repair services" copy="Everything your vehicle needs to look right, fit right, and get back on the road." />
              <p className="section-index">02 / SERVICES</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-image">
                    <Image src={service.image} alt={service.alt} fill sizes="(max-width: 740px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                    <span>{service.number}</span>
                  </div>
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p dangerouslySetInnerHTML={{ __html: service.description }} />
                    <a href="#estimate" aria-label={`Request an estimate for ${service.title}`}>Start your estimate <span>↗</span></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="page-shell">
            <div className="heading-row heading-row-dark">
              <SectionHeading kicker="Real CEN CAL work" title="The work speaks for itself." light />
              <p>Repair process and finished-vehicle photography from <a href="https://www.instagram.com/cencalcollision/" target="_blank" rel="noopener noreferrer">@cencalcollision</a>.</p>
            </div>
            <div className="gallery-grid">
              {gallery.map((item) => (
                <a className={`gallery-item ${item.className}`} href={item.href} target="_blank" rel="noopener noreferrer" key={item.image}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                  <span className="gallery-number">CEN CAL / {String(gallery.indexOf(item) + 1).padStart(2, "0")}</span>
                  <span className="gallery-label"><strong>{item.label}</strong><small>View project ↗</small></span>
                </a>
              ))}
            </div>
            <div className="work-footer">
              <p>Follow current repairs, shop updates, and completed vehicles.</p>
              <a className="button button-secondary" href="https://www.instagram.com/cencalcollision/" target="_blank" rel="noopener noreferrer">See more on Instagram <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="process section-light" id="process">
          <div className="page-shell">
            <SectionHeading kicker="How it works" title="A simpler repair experience" copy="A clear, four-step path from first contact to final delivery." />
            <ol className="process-grid">
              {[
                ["01", "Get in touch", "Tell us what happened and share your basic vehicle information."],
                ["02", "Vehicle assessment", "CEN CAL evaluates visible damage and the repair requirements."],
                ["03", "Professional repair", "Your vehicle moves through the appropriate body and refinishing process."],
                ["04", "Back on the road", "A final inspection is completed before your vehicle is delivered."],
              ].map(([number, title, copy]) => (
                <li key={number}><span>{number}</span><i /><h3>{title}</h3><p>{copy}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="why" id="why">
          <Image src="/images/cencal/paint-refinishing.jpg" alt="" fill sizes="100vw" aria-hidden="true" />
          <div className="why-overlay" />
          <div className="page-shell why-inner">
            <div className="why-heading">
              <p className="section-kicker"><span /> The CEN CAL standard</p>
              <h2>Why drivers<br />choose <em>CEN CAL.</em></h2>
            </div>
            <div className="value-grid">
              {[
                ["01", "Quality workmanship", "Attention to fit, finish, and repair quality."],
                ["02", "Clear communication", "Useful updates throughout the repair experience."],
                ["03", "Local service", "Conveniently located in Patterson, California."],
                ["04", "Customer focused", "A straightforward process built around your vehicle and needs."],
              ].map(([number, title, copy]) => (
                <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews section-light" id="reviews">
          <div className="page-shell">
            <div className="heading-row">
              <SectionHeading kicker="Verified customer feedback" title="What our customers say" />
              <a className="text-link" href="https://reviews.birdeye.com/cencal-collision-167533976112839" target="_blank" rel="noopener noreferrer">View review source <span>↗</span></a>
            </div>
            <div className="review-grid">
              {[
                ["“", "The work was incredible! Matched the paint perfectly!", "Kim Mendonca", "Google review"],
                ["“", "They went above and beyond.", "Cheri Flowerdew", "Google review"],
                ["“", "Very good customer service.", "Angel Vivero", "Google review"],
              ].map(([quote, copy, name, source]) => (
                <figure className="review-card" key={name}>
                  <span aria-hidden="true">{quote}</span>
                  <blockquote>{copy}</blockquote>
                  <figcaption><strong>{name}</strong><small>{source}</small></figcaption>
                </figure>
              ))}
            </div>
            <p className="review-disclaimer">Excerpts from verified public Google reviews surfaced by Birdeye. Edited only for length.</p>
          </div>
        </section>

        <section className="estimate-cta" id="estimate">
          <Image src="/images/cencal/paint-booth.jpg" alt="Vehicle prepared for refinishing at CEN CAL Collision" fill sizes="100vw" />
          <div className="estimate-cta-overlay" />
          <div className="page-shell estimate-cta-content">
            <p className="section-kicker"><span /> Start here</p>
            <h2>Been in<br />an accident?</h2>
            <p>Start your repair with CEN CAL Collision.</p>
            <div>
              <a className="button button-primary" href="#contact-form">Get an estimate <span>↗</span></a>
              <a className="button button-secondary" href="tel:+12098943889">Call (209) 894-3889</a>
            </div>
          </div>
        </section>

        <section className="contact section-light" id="contact">
          <div className="page-shell contact-top">
            <div className="contact-intro">
              <SectionHeading kicker="Patterson, California" title="Let's get your repair started" copy="Tell us about your vehicle and the damage. The team can review the basics and help you plan the next step." />
              <div className="contact-facts">
                <div><span>Visit</span><p>305 S First Street<br />Patterson, CA 95363</p></div>
                <div><span>Call</span><p><a href="tel:+12098943889">(209) 894-3889</a></p></div>
                <div><span>Hours</span><p>Monday–Friday<br />8:00 AM–5:00 PM</p></div>
              </div>
            </div>
            <div className="form-panel" id="contact-form">
              <p className="form-step">Estimate request / 01</p>
              <h3>Tell us about your vehicle.</h3>
              <EstimateForm />
            </div>
          </div>
          <div className="map-wrap">
            <iframe title="Map showing CEN CAL Collision at 305 S First Street in Patterson, California" src="https://www.google.com/maps?q=305+S+First+Street,+Patterson,+CA+95363&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="map-card">
              <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={60} height={60} />
              <div><strong>CEN CAL Collision</strong><span>305 S First Street, Patterson</span></div>
              <a href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Directions ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={86} height={86} />
            <p>Professional collision repair.<br />Local Patterson service.</p>
          </div>
          <div><span className="footer-label">Navigate</span><nav><a href="#home">Home</a><a href="#services">Services</a><a href="#work">Our Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav></div>
          <div><span className="footer-label">Visit</span><p>305 S First Street<br />Patterson, CA 95363</p><a className="footer-link" href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Get directions ↗</a></div>
          <div><span className="footer-label">Connect</span><a className="instagram-link" href="https://www.instagram.com/cencalcollision/" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">◎</i>@cencalcollision</a><a className="footer-phone" href="tel:+12098943889">(209) 894-3889</a></div>
        </div>
        <div className="page-shell footer-bottom">
          <p>© {new Date().getFullYear()} CEN CAL Collision</p>
          <div><a href="/privacy">Privacy Policy</a><a href="/accessibility">Accessibility</a></div>
        </div>
      </footer>
      <MobileActionBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
