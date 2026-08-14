"use client";

import { useEffect } from "react";

export type ConversionEvent =
  | "estimate_start"
  | "photo_upload"
  | "estimate_submit"
  | "call_click"
  | "directions_click"
  | "instagram_click"
  | "contact_submit";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackConversion(event: ConversionEvent, detail: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...detail };
  window.dataLayer?.push(payload);
  window.dispatchEvent(new CustomEvent("cencal:conversion", { detail: payload }));
}

export function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const tracked = target?.closest<HTMLElement>("[data-event]");
      const eventName = tracked?.dataset.event as ConversionEvent | undefined;
      if (eventName) trackConversion(eventName, { link_url: tracked?.getAttribute("href") ?? undefined });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
