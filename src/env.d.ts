/// <reference types="astro/client" />
/// <reference types="@cloudflare/workers-types" />

// Ce que le Worker reçoit de wrangler.jsonc (bindings + vars).
interface Env {
  DB: D1Database;
  PHOTOS: R2Bucket;
  ASSETS: Fetcher;
}

type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

declare namespace App {
  interface Locals extends Runtime {}
}
