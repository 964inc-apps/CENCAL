import Image from "next/image";
import { EstimateForm, MobileActionBar, SiteHeader } from "./site-client";

const services = [
  {
    number: "01",
    title: "Collision Repair",
    description: "A clear repair plan and professional body work for vehicles affected by minor or major collisions.",
    image: "/images/cencal/body-assessment.jpg",
    alt: "Collision damage being assessed at CEN CAL Collision",
    position: "center 58%",
  },
  {
    number: "02",
    title: "Body & Panel Repair",
    description: "Careful repair of bumpers, fenders, doors, panels, and other exterior body components.",
    image: "/images/cencal/service-truck.jpg",
    alt: "Utility truck body work at the CEN CAL shop",
    position: "center 54%",
  },
  {
    number: "03",
    title: "Paint & Refinishing",
    description: "Professional paint preparation, refinishing, and color matching for a cohesive finish.",
    image: "/images/cencal/paint-refinishing.jpg",
    alt: "Technician refinishing a blue vehicle in the CEN CAL paint booth",
    position: "center 63%",
  },
  {
    number: "04",
    title: "Frame & Structural",
    description: "Measured structural and framework repairs aligned to the vehicle’s repair requirements.",
    image: "/images/cencal/paint-booth.jpg",
    alt: "Vehicle prepared for repair inside the CEN CAL paint booth",
    position: "center 56%",
  },
  {
    number: "05",
    title: "Insurance Assistance",
    description: "Straightforward help navigating repair documentation and communication with your carrier.",
    image: "/images/cencal/finished-silverado.jpg",
    alt: "Finished silver Chevrolet truck outside CEN CAL Collision",
    position: "center 58%",
  },
];

const gallery = [
  {
    image: "/images/cencal/finished-buick.jpg",
    alt: "Finished gray Buick outside the CEN CAL Collision shop",
    label: "Finished Repair",
    className: "gallery-feature",
    href: "https://www.instagram.com/cencalcollision/p/DO9g3NOEpV4/",
    position: "center center",
  },
  {
    image: "/images/cencal/shop-corvette.jpg",
    alt: "Yellow Corvette inside the CEN CAL Collision shop",
    label: "Shop Process",
    className: "",
    href: "https://www.instagram.com/cencalcollision/reel/DYh9kCXI6yM/",
    position: "center 58%",
  },
  {
    image: "/images/cencal/paint-finish.jpg",
    alt: "Freshly refinished vehicle panel in the paint booth",
    label: "Paint Finish",
    className: "",
    href: "https://www.instagram.com/cencalcollision/reel/DXzc4-0oJgI/",
    position: "center 58%",
  },
  {
    image: "/images/cencal/classic-ford.jpg",
    alt: "Glossy red classic Ford truck after body work",
    label: "Custom Body Work",
    className: "gallery-half",
    href: "https://www.instagram.com/cencalcollision/p/DZNmoqPmox7/",
    position: "center 62%",
  },
  {
    image: "/images/cencal/finished-supra.jpg",
    alt: "White Toyota Supra photographed after service",
    label: "Finished Vehicle",
    className: "gallery-half",
    href: "https://www.instagram.com/cencalcollision/p/DbTrULCj0I_/",
    position: "center 62%",
  },
];

function SectionHeading({ kicker, title, copy, inverse = false }: { kicker: string; title: string; copy?: string; inverse?: boolean }) {
  return (
    <div className={`section-heading ${inverse ? "section-heading-inverse" : ""}`}>
      <p className="section-kicker">{kicker}</p>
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
          <div className="hero-content page-shell">
            <p className="eyebrow">Collision repair <span aria-hidden="true">•</span> Patterson, CA</p>
            <h1 id="hero-title"><span>Collision Repair</span><span>Done Right.</span></h1>
            <p className="hero-copy">Professional auto body repair, refinishing, and collision service from a local Patterson shop focused on quality workmanship.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#estimate">Get an estimate <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="#work">View our work <span aria-hidden="true">↓</span></a>
            </div>
            <p className="location-line">305 S First Street, Patterson</p>
          </div>
        </section>

        <section className="trust-strip" aria-label="Core collision repair services">
          <div className="page-shell trust-grid">
            {["Collision Repair", "Auto Body", "Paint & Refinishing", "Insurance Assistance"].map((label, index) => (
              <div className="trust-item" key={label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="services section-light" id="services">
          <div className="page-shell">
            <div className="heading-row">
              <SectionHeading kicker="Our services" title="The right repair starts here." copy="Focused collision services, clear communication, and careful workmanship from assessment through final inspection." />
              <p className="section-index">01 / SERVICES</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-image">
                    <Image src={service.image} alt={service.alt} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectPosition: service.position }} />
                    <span aria-hidden="true">{service.number}</span>
                  </div>
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#estimate" aria-label={`Request an estimate for ${service.title}`}>Start your estimate <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="page-shell">
            <div className="heading-row heading-row-dark">
              <SectionHeading kicker="Our work" title="The work speaks for itself." inverse />
              <p>Authentic repair-process and finished-vehicle photography from CEN CAL Collision.</p>
            </div>
            <div className="gallery-grid">
              {gallery.map((item, index) => (
                <a className={`gallery-item ${item.className}`} href={item.href} target="_blank" rel="noopener noreferrer" key={item.image}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectPosition: item.position }} />
                  <span className="gallery-number">CEN CAL / {String(index + 1).padStart(2, "0")}</span>
                  <span className="gallery-label"><strong>{item.label}</strong><small>View project ↗</small></span>
                </a>
              ))}
            </div>
            <div className="work-footer">
              <p>See current repairs, shop updates, and completed vehicles.</p>
              <a className="button button-secondary" href="https://www.instagram.com/cencalcollision/" target="_blank" rel="noopener noreferrer">View @cencalcollision <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="experience section-light" id="about">
          <div className="page-shell experience-intro">
            <SectionHeading kicker="Why CEN CAL" title="A better repair experience." copy="Quality work and a straightforward process—without the noise of a national chain." />
            <div className="value-grid">
              {[
                ["01", "Quality workmanship", "Attention to the details that determine fit, finish, and appearance."],
                ["02", "Clear communication", "Useful updates and a repair plan you can understand."],
                ["03", "Local service", "Collision repair conveniently located in Patterson, California."],
                ["04", "Customer focused", "A professional experience centered on getting you back on the road."],
              ].map(([number, title, copy]) => (
                <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
          <div className="page-shell process-block">
            <div className="process-heading">
              <p className="section-kicker">Repair process</p>
              <h2>Clear from first look to final check.</h2>
            </div>
            <ol className="process-list">
              {[
                ["01", "Assessment", "Tell us what happened and let the team review the vehicle."],
                ["02", "Repair Plan", "The repair requirements and next steps are mapped out clearly."],
                ["03", "Body & Refinishing", "Your vehicle moves through the appropriate repair and finish work."],
                ["04", "Final Inspection", "The completed repair is checked before your vehicle is delivered."],
              ].map(([number, title, copy]) => (
                <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="estimate-cta" id="estimate">
          <Image src="/images/cencal/paint-refinishing.jpg" alt="CEN CAL technician refinishing a vehicle in the paint booth" fill sizes="100vw" />
          <div className="estimate-cta-content page-shell">
            <p className="section-kicker">Start here</p>
            <h2>Need collision repair?</h2>
            <p>Start with CEN CAL Collision in Patterson.</p>
            <div>
              <a className="button button-primary" href="#contact-form">Get an estimate <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="#contact">Contact us <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="contact section-light" id="contact">
          <div className="page-shell contact-top">
            <div className="contact-intro">
              <SectionHeading kicker="Patterson, California" title="Let’s get your repair started." copy="Tell us about your vehicle and the damage. The team can review the basics and help you plan the next step." />
              <div className="contact-facts">
                <div><span>Visit</span><p>305 S First Street<br />Patterson, CA 95363</p></div>
                <div><span>Call</span><p><a href="tel:+12098943889">(209) 894-3889</a></p></div>
                <div><span>Hours</span><p>Monday–Friday<br />8:00 AM–5:00 PM</p></div>
              </div>
              <a className="button button-outline-dark directions-button" href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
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
              <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={64} height={64} />
              <div><strong>CEN CAL Collision</strong><span>305 S First Street, Patterson</span></div>
              <a href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Directions ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={88} height={88} />
            <p>Professional collision repair.<br />Local Patterson service.</p>
          </div>
          <div><span className="footer-label">Navigate</span><nav><a href="#services">Services</a><a href="#work">Our Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav></div>
          <div><span className="footer-label">Visit</span><p>305 S First Street<br />Patterson, CA 95363</p><a className="footer-link" href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Get directions ↗</a></div>
          <div><span className="footer-label">Connect</span><a className="instagram-link" href="https://www.instagram.com/cencalcollision/" target="_blank" rel="noopener noreferrer">@cencalcollision</a><a className="footer-phone" href="tel:+12098943889">(209) 894-3889</a></div>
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
