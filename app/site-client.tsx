"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { trackConversion } from "./analytics-client";

const phoneDisplay = "(209) 894-3889";
const phoneHref = "+12098943889";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-lock", open);
    return () => document.body.classList.remove("menu-lock");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <Link className="brand" href="/" aria-label="CEN CAL Collision home" onClick={close}>
        <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={58} height={58} priority />
        <span><strong>CEN CAL</strong><small>Collision</small></span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link href="/#services">Services</Link>
        <Link href="/#work">Our Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>

      <a className="header-cta" href="/estimate">Get an estimate <span aria-hidden="true">↗</span></a>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>

      <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
        {[
          ["Services", "/#services"],
          ["Our Work", "/#work"],
          ["About", "/#about"],
          ["Contact", "/#contact"],
        ].map(([label, target]) => (
          <a key={label} href={target} onClick={close}>{label}<span>↗</span></a>
        ))}
        <div className="mobile-nav-contact">
          <a data-event="call_click" href={`tel:${phoneHref}`}>{phoneDisplay}</a>
          <p>305 S First Street<br />Patterson, CA 95363</p>
        </div>
      </nav>
    </header>
  );
}

type FormStatus = "idle" | "loading" | "success" | "error";

type EstimateDetails = {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  damage: string;
};

export function EstimateForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [details, setDetails] = useState<EstimateDetails | null>(null);

  const textHref = useMemo(() => {
    if (!details) return `sms:${phoneHref}`;
    const body = [
      "Estimate request for CEN CAL Collision",
      `Name: ${details.name}`,
      `Phone: ${details.phone}`,
      `Email: ${details.email}`,
      `Vehicle: ${details.vehicle}`,
      `Damage: ${details.damage}`,
    ].join("\n");
    return `sms:${phoneHref}?body=${encodeURIComponent(body)}`;
  }, [details]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error");
      setMessage("Please complete the required fields before continuing.");
      return;
    }

    const nextDetails: EstimateDetails = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      vehicle: String(data.get("vehicle") ?? ""),
      damage: String(data.get("damage") ?? ""),
    };

    window.setTimeout(() => {
      setDetails(nextDetails);
      setStatus("success");
      trackConversion("contact_submit", { form: "homepage_quick_estimate" });
    }, 650);
  };

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <span className="success-check" aria-hidden="true">✓</span>
        <p className="section-kicker">Request ready</p>
        <h3>Let&apos;s get you back on the road.</h3>
        <p>Your estimate details are ready. Text them to CEN CAL or call the shop to start your assessment. Photos can be shared directly with the team.</p>
        <div className="success-actions">
          <a className="button button-primary" href={textHref}>Text details <span>↗</span></a>
          <a className="button button-outline-dark" href={`tel:${phoneHref}`}>Call {phoneDisplay}</a>
        </div>
        <button className="text-button" type="button" onClick={() => { setStatus("idle"); setDetails(null); }}>Start another request</button>
      </div>
    );
  }

  return (
    <form className="estimate-form" onSubmit={submit} noValidate>
      <div className="field-row">
        <label><span>Name <b>*</b></span><input name="name" autoComplete="name" required /></label>
        <label><span>Phone <b>*</b></span><input name="phone" type="tel" autoComplete="tel" required /></label>
      </div>
      <label><span>Email <b>*</b></span><input name="email" type="email" autoComplete="email" required /></label>
      <label><span>Vehicle <b>*</b></span><input name="vehicle" placeholder="Year, make, and model" required /></label>
      <label><span>Damage description <b>*</b></span><textarea name="damage" rows={5} placeholder="Tell us what happened and where the vehicle is damaged." required /></label>
      {status === "error" && <p className="form-error" role="alert">{message}</p>}
      <button className="button button-primary form-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Preparing request…" : "Request an estimate"}<span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">This prepares a text-ready request. Nothing is sent until you choose to text or call CEN CAL.</p>
    </form>
  );
}

export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick actions">
      <a data-event="call_click" href={`tel:${phoneHref}`}><span aria-hidden="true">☎</span>Call</a>
      <a className="mobile-estimate" href="/estimate"><span aria-hidden="true">↗</span>Estimate</a>
      <a data-event="directions_click" href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">⌖</span>Directions</a>
    </nav>
  );
}
