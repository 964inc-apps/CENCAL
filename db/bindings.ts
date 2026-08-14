import { env } from "cloudflare:workers";

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>;
}

export interface R2Bucket {
  put(key: string, value: ArrayBuffer, options?: { httpMetadata?: { contentType?: string }; customMetadata?: Record<string, string> }): Promise<unknown>;
  delete(keys: string | string[]): Promise<unknown>;
}

type SiteEnv = {
  DB: D1Database;
  LEADS_BUCKET: R2Bucket;
  INDEXNOW_KEY?: string;
  INDEXNOW_WEBHOOK_SECRET?: string;
  SITE_ORIGIN?: string;
};

export const siteEnv = env as unknown as SiteEnv;
