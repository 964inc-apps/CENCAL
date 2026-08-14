import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-grid">
        <div className="footer-brand">
          <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={88} height={88} />
          <p>Professional collision repair.<br />Local Patterson service.</p>
        </div>
        <div><span className="footer-label">Navigate</span><nav><Link href="/#services">Services</Link><Link href="/#work">Our Work</Link><Link href="/service-areas">Service Area</Link><Link href="/resources">Resources</Link></nav></div>
        <div><span className="footer-label">Visit</span><p>305 S First Street<br />Patterson, CA 95363</p><a className="footer-link" data-event="directions_click" href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Get directions ↗</a></div>
        <div><span className="footer-label">Connect</span><a className="instagram-link" data-event="instagram_click" href="https://www.instagram.com/cencalcollision/" target="_blank" rel="noopener noreferrer">@cencalcollision</a><a className="footer-phone" data-event="call_click" href="tel:+12098943889">(209) 894-3889</a></div>
      </div>
      <div className="page-shell footer-bottom">
        <p>© {new Date().getFullYear()} CEN CAL Collision</p>
        <div><Link href="/privacy">Privacy Policy</Link><Link href="/accessibility">Accessibility</Link></div>
      </div>
    </footer>
  );
}
