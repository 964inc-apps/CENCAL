import { getSiteEnv, type D1Database } from "@/db/bindings";

const MAX_FILES = 10;
const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 40 * 1024 * 1024;
const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
]);

type ParsedEstimate = {
  fullName: string;
  phone: string;
  email: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  vin: string | null;
  incidentSummary: string;
  damageDescription: string;
  paymentMethod: "self_pay" | "insurance";
  insuranceCompany: string | null;
  claimNumber: string | null;
  adjusterName: string | null;
  adjusterPhone: string | null;
  sourcePath: string;
};

function clean(form: FormData, name: string, max = 500) {
  return String(form.get(name) ?? "").trim().replace(/\s+/g, " ").slice(0, max);
}

function required(value: string, label: string, min = 2) {
  if (value.length < min) throw new Error(`${label} is required.`);
}

function parseEstimate(form: FormData): ParsedEstimate {
  const fullName = clean(form, "fullName", 100);
  const phone = clean(form, "phone", 30);
  const email = clean(form, "email", 160).toLowerCase();
  const vehicleYear = clean(form, "vehicleYear", 4);
  const vehicleMake = clean(form, "vehicleMake", 60);
  const vehicleModel = clean(form, "vehicleModel", 80);
  const vin = clean(form, "vin", 17).toUpperCase() || null;
  const incidentSummary = clean(form, "incidentSummary", 240);
  const damageDescription = clean(form, "damageDescription", 1800);
  const rawPayment = clean(form, "paymentMethod", 20);
  const paymentMethod = rawPayment === "insurance" ? "insurance" : rawPayment === "self_pay" ? "self_pay" : null;
  const insuranceCompany = clean(form, "insuranceCompany", 100) || null;
  const claimNumber = clean(form, "claimNumber", 80) || null;
  const adjusterName = clean(form, "adjusterName", 100) || null;
  const adjusterPhone = clean(form, "adjusterPhone", 30) || null;
  const sourcePath = clean(form, "sourcePath", 120) || "/estimate";

  required(fullName, "Full name");
  if (!/^\+?[\d\s().-]{7,30}$/.test(phone)) throw new Error("Enter a valid phone number.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  if (!/^\d{4}$/.test(vehicleYear) || Number(vehicleYear) < 1900 || Number(vehicleYear) > new Date().getFullYear() + 1) throw new Error("Enter a valid vehicle year.");
  required(vehicleMake, "Vehicle make");
  required(vehicleModel, "Vehicle model");
  if (vin && !/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) throw new Error("The VIN must contain 17 valid characters.");
  required(incidentSummary, "Incident summary", 5);
  required(damageDescription, "Damage description", 10);
  if (!paymentMethod) throw new Error("Choose self-pay or insurance.");
  if (paymentMethod === "insurance" && !insuranceCompany) throw new Error("Enter the insurance company name.");
  if (!sourcePath.startsWith("/")) throw new Error("Invalid request source.");

  return { fullName, phone, email, vehicleYear, vehicleMake, vehicleModel, vin, incidentSummary, damageDescription, paymentMethod, insuranceCompany, claimNumber, adjusterName, adjusterPhone, sourcePath };
}

async function ensureSchema(database: D1Database) {
  await database.batch([
    database.prepare(`CREATE TABLE IF NOT EXISTS estimate_requests (
      id text PRIMARY KEY NOT NULL, created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL,
      status text DEFAULT 'new' NOT NULL, full_name text NOT NULL, phone text NOT NULL,
      email text NOT NULL, vehicle_year text NOT NULL, vehicle_make text NOT NULL,
      vehicle_model text NOT NULL, vin text, incident_summary text NOT NULL,
      damage_description text NOT NULL, payment_method text NOT NULL,
      insurance_company text, claim_number text, adjuster_name text, adjuster_phone text,
      photo_count integer DEFAULT 0 NOT NULL, source_path text DEFAULT '/estimate' NOT NULL
    )`),
    database.prepare(`CREATE TABLE IF NOT EXISTS estimate_photos (
      id text PRIMARY KEY NOT NULL, request_id text NOT NULL, object_key text NOT NULL UNIQUE,
      original_name text NOT NULL, content_type text NOT NULL, size_bytes integer NOT NULL,
      created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL,
      FOREIGN KEY (request_id) REFERENCES estimate_requests(id) ON UPDATE no action ON DELETE cascade
    )`),
    database.prepare("CREATE INDEX IF NOT EXISTS estimate_requests_created_at_idx ON estimate_requests (created_at)"),
    database.prepare("CREATE INDEX IF NOT EXISTS estimate_requests_status_idx ON estimate_requests (status)"),
    database.prepare("CREATE INDEX IF NOT EXISTS estimate_photos_request_id_idx ON estimate_photos (request_id)"),
  ]);
}

export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store", "Content-Type": "application/json; charset=utf-8" };
  try {
    const siteEnv = await getSiteEnv();
    if (!siteEnv.DB || !siteEnv.LEADS_BUCKET) {
      return new Response(JSON.stringify({ error: "Estimate storage is not configured for this deployment. Please call the shop for help." }), { status: 503, headers });
    }
    const database = siteEnv.DB;
    const bucket = siteEnv.LEADS_BUCKET;
    const form = await request.formData();
    const estimate = parseEstimate(form);
    const photos = form.getAll("photos").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (photos.length < 1) throw new Error("Add at least one damage photo.");
    if (photos.length > MAX_FILES) throw new Error(`Add no more than ${MAX_FILES} photos.`);

    let totalBytes = 0;
    for (const photo of photos) {
      totalBytes += photo.size;
      if (!allowedTypes.has(photo.type)) throw new Error("Photos must be JPEG or PNG files.");
      if (photo.size > MAX_FILE_BYTES) throw new Error("Each photo must be 8 MB or smaller.");
    }
    if (totalBytes > MAX_TOTAL_BYTES) throw new Error("The photo selection must total 40 MB or less.");

    await ensureSchema(database);
    const requestId = crypto.randomUUID();
    const month = new Date().toISOString().slice(0, 7);
    const uploads: Array<{ id: string; key: string; file: File }> = [];

    try {
      for (const photo of photos) {
        const id = crypto.randomUUID();
        const extension = allowedTypes.get(photo.type)!;
        const key = `estimate-uploads/${month}/${requestId}/${id}.${extension}`;
        await bucket.put(key, await photo.arrayBuffer(), {
          httpMetadata: { contentType: photo.type },
          customMetadata: { requestId, originalName: photo.name.slice(0, 160) },
        });
        uploads.push({ id, key, file: photo });
      }

      const requestStatement = database.prepare(`INSERT INTO estimate_requests (
        id, full_name, phone, email, vehicle_year, vehicle_make, vehicle_model, vin,
        incident_summary, damage_description, payment_method, insurance_company,
        claim_number, adjuster_name, adjuster_phone, photo_count, source_path
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
        requestId, estimate.fullName, estimate.phone, estimate.email, estimate.vehicleYear,
        estimate.vehicleMake, estimate.vehicleModel, estimate.vin, estimate.incidentSummary,
        estimate.damageDescription, estimate.paymentMethod, estimate.insuranceCompany,
        estimate.claimNumber, estimate.adjusterName, estimate.adjusterPhone, uploads.length,
        estimate.sourcePath,
      );
      const photoStatements = uploads.map(({ id, key, file }) => database.prepare(
        "INSERT INTO estimate_photos (id, request_id, object_key, original_name, content_type, size_bytes) VALUES (?, ?, ?, ?, ?, ?)",
      ).bind(id, requestId, key, file.name.slice(0, 160), file.type, file.size));
      await database.batch([requestStatement, ...photoStatements]);
    } catch (error) {
      if (uploads.length) await bucket.delete(uploads.map((upload) => upload.key)).catch(() => undefined);
      throw error;
    }

    return new Response(JSON.stringify({ id: requestId }), { status: 201, headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The estimate request could not be submitted.";
    const status = /required|valid|choose|add|photo|vin|insurance company/i.test(message) ? 400 : 500;
    return new Response(JSON.stringify({ error: status === 400 ? message : "The estimate request could not be submitted. Please call the shop for help." }), { status, headers });
  }
}
