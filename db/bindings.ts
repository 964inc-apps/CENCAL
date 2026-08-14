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
  DB?: D1Database;
  LEADS_BUCKET?: R2Bucket;
  INDEXNOW_KEY?: string;
  INDEXNOW_WEBHOOK_SECRET?: string;
  SITE_ORIGIN?: string;
};

export async function getSiteEnv(): Promise<SiteEnv> {
  let cloudflareEnv: SiteEnv = {};
  try {
    const moduleName = "cloudflare:workers";
    const workers = await import(moduleName);
    cloudflareEnv = workers.env as unknown as SiteEnv;
  } catch {
    // Vercel and regular Node.js builds do not provide Cloudflare bindings.
    // Runtime routes below handle absent D1/R2 bindings explicitly.
  }

  return {
    ...cloudflareEnv,
    INDEXNOW_KEY: cloudflareEnv.INDEXNOW_KEY ?? process.env.INDEXNOW_KEY,
    INDEXNOW_WEBHOOK_SECRET: cloudflareEnv.INDEXNOW_WEBHOOK_SECRET ?? process.env.INDEXNOW_WEBHOOK_SECRET,
    SITE_ORIGIN: cloudflareEnv.SITE_ORIGIN ?? process.env.SITE_ORIGIN,
  };
}
