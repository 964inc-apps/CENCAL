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

export type SiteEnv = {
  DB?: D1Database;
  LEADS_BUCKET?: R2Bucket;
  INDEXNOW_KEY?: string;
  INDEXNOW_WEBHOOK_SECRET?: string;
  SITE_ORIGIN?: string;
};

declare global {
  var __CENCAL_SITE_ENV__: SiteEnv | undefined;
}

export async function getSiteEnv(): Promise<SiteEnv> {
  const cloudflareEnv = globalThis.__CENCAL_SITE_ENV__ ?? {};

  return {
    ...cloudflareEnv,
    INDEXNOW_KEY: cloudflareEnv.INDEXNOW_KEY ?? process.env.INDEXNOW_KEY,
    INDEXNOW_WEBHOOK_SECRET: cloudflareEnv.INDEXNOW_WEBHOOK_SECRET ?? process.env.INDEXNOW_WEBHOOK_SECRET,
    SITE_ORIGIN: cloudflareEnv.SITE_ORIGIN ?? process.env.SITE_ORIGIN,
  };
}
