"use client";

import Image from "next/image";
import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { trackConversion } from "../analytics-client";

const MAX_PHOTOS = 10;
const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 40 * 1024 * 1024;
const acceptedTypes = new Set(["image/jpeg", "image/png"]);

type UploadStatus = "idle" | "submitting" | "success" | "error";
type SelectedPhoto = { file: File; url: string; id: string };

function formatBytes(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FullEstimateForm() {
  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("self_pay");
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [requestId, setRequestId] = useState("");
  const started = useRef(false);
  const latestPhotos = useRef<SelectedPhoto[]>([]);

  useEffect(() => { latestPhotos.current = photos; }, [photos]);
  useEffect(() => () => latestPhotos.current.forEach((photo) => URL.revokeObjectURL(photo.url)), []);

  const totalBytes = useMemo(() => photos.reduce((sum, photo) => sum + photo.file.size, 0), [photos]);

  const markStarted = () => {
    if (!started.current) {
      started.current = true;
      trackConversion("estimate_start", { form: "full_estimate" });
    }
  };

  const addPhotos = (event: ChangeEvent<HTMLInputElement>) => {
    markStarted();
    setError("");
    const incoming = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!incoming.length) return;
    const invalid = incoming.find((file) => !acceptedTypes.has(file.type) || file.size > MAX_FILE_BYTES);
    if (invalid) {
      setError("Choose JPEG or PNG photos that are 8 MB or smaller each.");
      return;
    }
    const deduped = incoming.filter((file) => !photos.some((photo) => photo.file.name === file.name && photo.file.size === file.size && photo.file.lastModified === file.lastModified));
    if (photos.length + deduped.length > MAX_PHOTOS) {
      setError(`You can add up to ${MAX_PHOTOS} photos.`);
      return;
    }
    if (totalBytes + deduped.reduce((sum, file) => sum + file.size, 0) > MAX_TOTAL_BYTES) {
      setError("The photo selection must total 40 MB or less.");
      return;
    }
    setPhotos((current) => [...current, ...deduped.map((file) => ({ file, url: URL.createObjectURL(file), id: crypto.randomUUID() }))]);
    trackConversion("photo_upload", { count: deduped.length });
  };

  const removePhoto = (id: string) => {
    setPhotos((current) => {
      const removed = current.find((photo) => photo.id === id);
      if (removed) URL.revokeObjectURL(removed.url);
      return current.filter((photo) => photo.id !== id);
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markStarted();
    setError("");
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setError("Please complete the required fields before submitting.");
      setStatus("error");
      return;
    }
    if (!photos.length) {
      setError("Add at least one damage photo.");
      setStatus("error");
      return;
    }

    const payload = new FormData(form);
    photos.forEach(({ file }) => payload.append("photos", file, file.name));
    payload.set("sourcePath", window.location.pathname);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/estimate");
    xhr.responseType = "json";
    xhr.upload.addEventListener("progress", (upload) => {
      if (upload.lengthComputable) setProgress(Math.round((upload.loaded / upload.total) * 100));
    });
    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        setRequestId(String(xhr.response?.id ?? ""));
        setStatus("success");
        setProgress(100);
        trackConversion("estimate_submit", { form: "full_estimate", photo_count: photos.length });
      } else {
        setError(String(xhr.response?.error ?? "The request could not be submitted. Please try again or call the shop."));
        setStatus("error");
      }
    });
    xhr.addEventListener("error", () => {
      setError("The request could not be submitted. Check your connection or call the shop.");
      setStatus("error");
    });
    setProgress(0);
    setStatus("submitting");
    xhr.send(payload);
  };

  if (status === "success") {
    return (
      <section className="estimate-success" aria-labelledby="estimate-success-title">
        <span className="success-check" aria-hidden="true">✓</span>
        <p className="section-kicker">Request received</p>
        <h2 id="estimate-success-title">Thank you.</h2>
        <p>Your estimate request and {photos.length} {photos.length === 1 ? "photo" : "photos"} were submitted privately. CEN CAL Collision can review the details and follow up using the contact information you provided.</p>
        {requestId && <p className="reference-number">Reference: {requestId.slice(0, 8).toUpperCase()}</p>}
        <div className="success-actions">
          <a className="button button-primary" data-event="directions_click" href="https://www.google.com/maps/dir/?api=1&destination=305+S+First+Street+Patterson+CA+95363" target="_blank" rel="noopener noreferrer">Get directions <span>↗</span></a>
          <a className="button button-outline-dark" data-event="call_click" href="tel:+12098943889">Call (209) 894-3889</a>
          <Link className="text-button-link" href="/">Return home</Link>
        </div>
      </section>
    );
  }

  return (
    <form className="full-estimate-form" onSubmit={submit} onFocus={markStarted} noValidate>
      <fieldset>
        <legend><span>01</span> Contact information</legend>
        <div className="estimate-fields estimate-fields-two">
          <label><span>Full name <b>*</b></span><input name="fullName" autoComplete="name" maxLength={100} required /></label>
          <label><span>Phone <b>*</b></span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} required /></label>
          <label className="field-wide"><span>Email <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={160} required /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend><span>02</span> Vehicle</legend>
        <div className="estimate-fields estimate-fields-three">
          <label><span>Year <b>*</b></span><input name="vehicleYear" inputMode="numeric" pattern="[0-9]{4}" minLength={4} maxLength={4} placeholder="2022" required /></label>
          <label><span>Make <b>*</b></span><input name="vehicleMake" autoComplete="off" maxLength={60} placeholder="Toyota" required /></label>
          <label><span>Model <b>*</b></span><input name="vehicleModel" autoComplete="off" maxLength={80} placeholder="Camry" required /></label>
          <label className="field-wide"><span>VIN <em>Optional</em></span><input name="vin" autoComplete="off" maxLength={17} pattern="[A-HJ-NPR-Za-hj-npr-z0-9]{17}" placeholder="17-character vehicle identification number" /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend><span>03</span> Damage details</legend>
        <div className="estimate-fields">
          <label><span>What happened? <b>*</b></span><input name="incidentSummary" maxLength={240} placeholder="Example: rear-ended while stopped" required /></label>
          <label><span>Where is the vehicle damaged? <b>*</b></span><textarea name="damageDescription" rows={5} maxLength={1800} placeholder="Describe the affected panels, lights, glass, or any drivability concerns." required /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend><span>04</span> Payment & insurance</legend>
        <div className="payment-options" role="radiogroup" aria-label="Payment method">
          <label htmlFor="payment-self" aria-label="Self-pay"><input id="payment-self" type="radio" name="paymentMethod" value="self_pay" checked={paymentMethod === "self_pay"} onChange={(event) => setPaymentMethod(event.target.value)} /><span><strong>Self-pay</strong><small>I plan to pay for the repair directly.</small></span></label>
          <label htmlFor="payment-insurance" aria-label="Insurance claim"><input id="payment-insurance" type="radio" name="paymentMethod" value="insurance" checked={paymentMethod === "insurance"} onChange={(event) => setPaymentMethod(event.target.value)} /><span><strong>Insurance claim</strong><small>I have or plan to open a claim.</small></span></label>
        </div>
        {paymentMethod === "insurance" && (
          <div className="insurance-fields" aria-live="polite">
            <p>CEN CAL can help organize repair documentation and communicate about the repair process. This does not imply a preferred-provider relationship with any insurer.</p>
            <div className="estimate-fields estimate-fields-two">
              <label><span>Insurance company <b>*</b></span><input name="insuranceCompany" maxLength={100} required /></label>
              <label><span>Claim number <em>Optional</em></span><input name="claimNumber" maxLength={80} /></label>
              <label><span>Adjuster name <em>Optional</em></span><input name="adjusterName" maxLength={100} /></label>
              <label><span>Adjuster phone <em>Optional</em></span><input name="adjusterPhone" type="tel" inputMode="tel" maxLength={30} /></label>
            </div>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend><span>05</span> Damage photos</legend>
        <div className="photo-instructions">
          <div><strong>Include the full vehicle and close-ups.</strong><p>Photograph every damaged area in good light. Avoid people, insurance cards, registration documents, and other sensitive information.</p></div>
          <span>{photos.length} / {MAX_PHOTOS}</span>
        </div>
        <div className="photo-actions">
          <label className="photo-button" htmlFor="estimate-gallery"><input id="estimate-gallery" aria-label="Add damage photos from this device" type="file" accept="image/jpeg,image/png" multiple onChange={addPhotos} /><span>Add from photos</span><small>JPEG or PNG · 8 MB each</small></label>
          <label className="photo-button" htmlFor="estimate-camera"><input id="estimate-camera" aria-label="Take a damage photo with the camera" type="file" accept="image/jpeg,image/png" capture="environment" onChange={addPhotos} /><span>Take a photo</span><small>Use your rear camera</small></label>
        </div>
        {photos.length > 0 && (
          <div className="photo-preview-grid" aria-label="Selected damage photos">
            {photos.map((photo, index) => (
              <figure key={photo.id}>
                <Image src={photo.url} alt={`Selected damage photo ${index + 1}`} fill unoptimized sizes="(max-width: 600px) 45vw, 180px" />
                <figcaption>{formatBytes(photo.file.size)}</figcaption>
                <button type="button" onClick={() => removePhoto(photo.id)} aria-label={`Remove ${photo.file.name}`}>×</button>
              </figure>
            ))}
          </div>
        )}
        <p className="photo-total">Selected total: {formatBytes(totalBytes)} of 40 MB</p>
      </fieldset>

      {error && <p className="estimate-error" role="alert">{error}</p>}
      {status === "submitting" && <div className="upload-progress" role="status" aria-live="polite"><span style={{ width: `${progress}%` }} /><p>Submitting securely… {progress}%</p></div>}
      <button className="button button-primary estimate-submit" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Submitting…" : "Submit estimate request"}<span aria-hidden="true">↗</span></button>
      <p className="estimate-privacy">Your details and photos are stored privately so the shop can respond to this estimate request. Submitting photos is not a final repair estimate or insurance authorization.</p>
    </form>
  );
}
