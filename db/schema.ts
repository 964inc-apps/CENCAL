import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const estimateRequests = sqliteTable(
  "estimate_requests",
  {
    id: text("id").primaryKey(),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    status: text("status", { enum: ["new", "contacted", "closed"] }).notNull().default("new"),
    fullName: text("full_name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull(),
    vehicleYear: text("vehicle_year").notNull(),
    vehicleMake: text("vehicle_make").notNull(),
    vehicleModel: text("vehicle_model").notNull(),
    vin: text("vin"),
    incidentSummary: text("incident_summary").notNull(),
    damageDescription: text("damage_description").notNull(),
    paymentMethod: text("payment_method", { enum: ["self_pay", "insurance"] }).notNull(),
    insuranceCompany: text("insurance_company"),
    claimNumber: text("claim_number"),
    adjusterName: text("adjuster_name"),
    adjusterPhone: text("adjuster_phone"),
    photoCount: integer("photo_count").notNull().default(0),
    sourcePath: text("source_path").notNull().default("/estimate"),
  },
  (table) => [
    index("estimate_requests_created_at_idx").on(table.createdAt),
    index("estimate_requests_status_idx").on(table.status),
  ],
);

export const estimatePhotos = sqliteTable(
  "estimate_photos",
  {
    id: text("id").primaryKey(),
    requestId: text("request_id").notNull().references(() => estimateRequests.id, { onDelete: "cascade" }),
    objectKey: text("object_key").notNull().unique(),
    originalName: text("original_name").notNull(),
    contentType: text("content_type").notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [index("estimate_photos_request_id_idx").on(table.requestId)],
);
