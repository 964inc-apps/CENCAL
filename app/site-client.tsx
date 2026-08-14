"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useState } from "react";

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

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
      <a className="brand" href="#home" aria-label="CEN CAL Collision home" onClick={close}>
        <Image src="/images/cencal/cencal-logo.jpg" alt="CEN CAL Collision" width={58} height={58} priority />
        <span><strong>CEN CAL</strong><small>Collision</small></span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#work">Our Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <a className="header-cta" href="#estimate">Get an estimate <span aria-hidden="true">↗</span></a>
      <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {["Home", "Services", "Our Work", "About", "Contact"].map((label) => (
          <a key={label} href={`#${label.toLowerCase().replace(" ", "-").replace("our-work", "work")}`} onClick={close}>{label}<span>↗</span></a>
        ))}
        <div className="mobile-nav-contact">
          <a href={`tel:${phoneHref}`}>{phoneDisplay}</a>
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
  year: string;
  make: string;
  model: string;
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
      `Vehicle: ${details.year} ${details.make} ${details.model}`,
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
    const photo = data.get("photo") as File | null;

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error");
      setMessage("Please complete the required fields before continuing.");
      return;
    }

    if (photo?.size && photo.size > 8 * 1024 * 1024) {
      setStatus("error");
      setMessage("Please choose a photo smaller than 8 MB.");
      return;
    }

    const nextDetails: EstimateDetails = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      year: String(data.get("year") ?? ""),
      make: String(data.get("make") ?? ""),
      model: String(data.get("model") ?? ""),
      damage: String(data.get("damage") ?? ""),
    };

    window.setTimeout(() => {
      setDetails(nextDetails);
      setStatus("success");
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
        <label>Name <span>*</span><input name="name" autoComplete="name" required /></label>
        <label>Phone <span>*</span><input name="phone" type="tel" autoComplete="tel" required /></label>
      </div>
      <label>Email <span>*</span><input name="email" type="email" autoComplete="email" required /></label>
      <div className="field-row field-row-three">
        <label>Vehicle year <span>*</span><input name="year" inputMode="numeric" pattern="[0-9]{4}" placeholder="2022" required /></label>
        <label>Make <span>*</span><input name="make" placeholder="Toyota" required /></label>
        <label>Model <span>*</span><input name="model" placeholder="Camry" required /></label>
      </div>
      <label>Brief description of damage <span>*</span><textarea name="damage" rows={4} placeholder="Tell us what happened and where the vehicle is damaged." required /></label>
      <label className="file-field">Optional damage photo<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /><small>JPG, PNG, or WebP · up to 8 MB</small></label>
      {status === "error" && <p className="form-error" role="alert">{message}</p>}
      <button className="button button-primary form-submit" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Preparing request…" : "Request an estimate"}<span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Submitting prepares a text-ready request. Nothing is sent until you choose to text or call CEN CAL.</p>
    </form>
  );
}

export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick actions">
      <a href={`tel:${phoneHref}`}><span aria-hidden="true">☎</span>Call</a>
      <a className="mobile-estimate" href="#estimate"><span aria-hidden="true">↗</span>Estimate</a>
      <a href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">⌖</span>Directions</a>
    </nav>
  );
}
