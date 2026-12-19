// Static site generator. `node build.mjs` -> dist/
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { render, SITE, setLinkData } from "./src/lib/site.mjs";
import { SPECS } from "./src/lib/specs.mjs";
import { loadPosts, postPage } from "./src/lib/posts.mjs";
import { withAutoTool } from "./src/lib/auto-tools.mjs";

setLinkData({
  guides: await loadPosts(),
  labels: Object.fromEntries(Object.entries(SPECS).map(([k, v]) => [k, String(v.h1 || v.title || "").split(" | ")[0]]))
});

const root = path.dirname(new URL(import.meta.url).pathname);
const dist = path.join(root, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

// 1. Pages
const dir = path.join(root, "src/pages");
const built = [];
// Sitemap lastmod = date of the last commit that touched the page module, so it stays stable between builds.
// Cloudflare Pages builds from a shallow clone, where `git log -- <file>` returns the newest commit for every file, so every
// page got the same lastmod (SEO audit, Dec 2026). Fix: fetch full history when the clone is shallow; if that fails, use the
// dates recorded in src/data/lastmod.json, which every full-history build keeps up to date.
const git = (args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
let shallow = false;
try { shallow = git(["rev-parse", "--is-shallow-repository"]) === "true"; } catch {}
if (shallow) { try { git(["fetch", "--unshallow", "--quiet"]); shallow = git(["rev-parse", "--is-shallow-repository"]) === "true"; } catch {} }
const LASTMOD_FILE = path.join(root, "src/data/lastmod.json");
let lastmodSaved = {};
try { lastmodSaved = JSON.parse(fs.readFileSync(LASTMOD_FILE, "utf8")); } catch {}
const lastmodSeen = {};
function fileDate(file) {
  const key = file.split(path.sep).join("/");
  if (shallow) return lastmodSaved[key] || undefined;
  try { const d = git(["log", "-1", "--format=%cs", "--", file]) || undefined; if (d) lastmodSeen[key] = d; return d; } catch { return lastmodSaved[key] || undefined; }
}
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = (await import(pathToFileURL(path.join(dir, f)).href)).default;
  for (const page of Array.isArray(mod) ? mod : [mod]) {
    const spec = SPECS[page.slug];
    if (!spec) throw new Error(`No spec registered for ${page.slug} (${f})`);
    const lastmod = fileDate(path.join("src/pages", f));
    const full = withAutoTool({ ...page, title: spec.title, meta: spec.meta, noindex: spec.noindex, updated: lastmod });
    const out = path.join(dist, page.slug === "/" ? "" : page.slug, "index.html");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, render(full));
    built.push({ slug: page.slug, noindex: !!spec.noindex, lastmod });
  }
}
// 1b. Guides posts (src/posts/*.mjs -> /guides/<slug>/)
for (const p of await loadPosts()) {
  const page = postPage(p);
  const out = path.join(dist, page.slug, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render({ ...page, title: p.title, meta: p.meta }));
  built.push({ slug: page.slug, noindex: !!p.noindex, lastmod: p.updated || p.date });
}

// 2. Assets (css, js, self-hosted fonts)
fs.cpSync(path.join(root, "src/assets"), path.join(dist, "assets"), { recursive: true });
fs.mkdirSync(path.join(dist, "assets/fonts"), { recursive: true });
const fonts = [["plus-jakarta-sans", ["400-normal", "500-normal", "600-normal", "700-normal", "800-normal"]]];
for (const [pkg, ws] of fonts) for (const w of ws) {
  const name = `${pkg}-latin-${w}.woff2`;
  fs.copyFileSync(path.join(root, "node_modules/@fontsource", pkg, "files", name), path.join(dist, "assets/fonts", name));
}

fs.copyFileSync(path.join(root, "src/assets/favicon.svg"), path.join(dist, "favicon.svg"));
fs.copyFileSync(path.join(root, "src/assets/favicon-48.png"), path.join(dist, "favicon.ico"));

// 3. 404, sitemap, robots, redirects, headers
const nf = render({ slug: "/404.html", title: "Page not found | Resvick Mortgages", meta: "That page is not here. Find guides on buying, renewing and refinancing in BC, a calculator, or a way to reach Joshua Resvick.", h1: "That page is not here", lede: "The address may have changed. These are the main sections of the site.", noindex: true,
  body: `<p>Try one of these: <a href="/first-time-home-buyer-bc/">first-time home buyers</a>, <a href="/mortgage-renewal-bc/">mortgage renewals</a>, <a href="/refinance-mortgage-bc/">refinancing</a>, <a href="/mortgage-calculators/">calculators</a>, or <a href="/contact/">contact Joshua</a> directly.</p>` });
fs.writeFileSync(path.join(dist, "404.html"), nf);
const today = new Date().toISOString().slice(0, 10);
// Keep the saved dates current whenever full history is available (a new, uncommitted page has no date yet and is left out).
if (!shallow && Object.keys(lastmodSeen).length) {
  const next = JSON.stringify(Object.fromEntries(Object.entries(lastmodSeen).sort()), null, 1) + "\n";
  let prev = ""; try { prev = fs.readFileSync(LASTMOD_FILE, "utf8"); } catch {}
  if (next !== prev) fs.writeFileSync(LASTMOD_FILE, next);
}
fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${built.filter((b) => !b.noindex).map((b) => `<url><loc>${SITE.origin}${b.slug}</loc><lastmod>${b.lastmod || today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /search\nDisallow: /thank-you/\nDisallow: /api/\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);
// /reviews -> Josh's Google review link, taken from src/data/reviews.json "writeLink" (Open Item 7). Until it is set, /reviews goes to the contact page.
let reviewsLink = "/contact/";
try { const rj = JSON.parse(fs.readFileSync(path.join(root, "src/data/reviews.json"), "utf8")); if (rj.writeLink) reviewsLink = rj.writeLink; } catch {}
fs.writeFileSync(path.join(dist, "_redirects"), `/home / 301\n/new-page / 301\n/about /about-joshua-resvick/ 301\n/contact /contact/ 301\n/mortgage-rates /mortgage-rates-bc/ 301\n/mortgage-rates/ /mortgage-rates-bc/ 301\n/rates /mortgage-rates-bc/ 301\n/rates/ /mortgage-rates-bc/ 301\n/mortgage-calculator /mortgage-calculators/ 301\n/mortgage-calculator/ /mortgage-calculators/ 301\n/calculators /mortgage-calculators/ 301\n/calculators/ /mortgage-calculators/ 301\n/cities /bc-mortgage-broker-service-areas/ 301\n/cities/ /bc-mortgage-broker-service-areas/ 301\n/guides/stress-test-exemption-switching-lenders-2024/ /stress-test-exemption-switching-lenders/ 301\n/guides/stress-test-exemption-switching-lenders-2024 /stress-test-exemption-switching-lenders/ 301\n/guides/how-much-suite-income-counts/ /how-much-suite-income-will-a-lender-count/ 301\n/guides/how-much-suite-income-counts /how-much-suite-income-will-a-lender-count/ 301\n/guides/secondary-suite-refinance-program-2025/ /secondary-suite-refinance/ 301\n/guides/secondary-suite-refinance-program-2025 /secondary-suite-refinance/ 301\n/guides/bc-property-transfer-tax-thresholds-2024/ /bc-property-transfer-tax-calculator/ 301\n/guides/bc-property-transfer-tax-thresholds-2024 /bc-property-transfer-tax-calculator/ 301\n/guides/when-to-start-your-renewal/ /early-mortgage-renewal/ 301\n/guides/when-to-start-your-renewal /early-mortgage-renewal/ 301\n/guides/bank-of-canada-december-2026-preview/ /guides/bank-of-canada-december-2026/ 301\n/guides/bank-of-canada-december-2026-preview /guides/bank-of-canada-december-2026/ 301\n/reviews ${reviewsLink} 302\n`);
fs.writeFileSync(path.join(dist, "_headers"), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/css/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/js/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/img/*\n  Cache-Control: public, max-age=2592000, stale-while-revalidate=86400\n/assets/downloads/*\n  Cache-Control: public, max-age=86400\n/assets/*.png\n  Cache-Control: public, max-age=2592000\n/assets/*.svg\n  Cache-Control: public, max-age=2592000\n`);

// 4. Cache-busting: CSS and JS are cached for a year, so every page links them with ?v=<content hash>. A changed file gets a new URL.
{
  const { createHash } = await import("node:crypto");
  const ver = {};
  const tag = (p) => (ver[p] ??= createHash("sha256").update(fs.readFileSync(path.join(dist, p))).digest("hex").slice(0, 10));
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []);
  for (const f of walk(dist)) {
    const html = fs.readFileSync(f, "utf8");
    const out = html.replace(/"\/(assets\/(?:css|js)\/[a-z0-9-]+\.(?:css|js))"/g, (m, p) => fs.existsSync(path.join(dist, p)) ? `"/${p}?v=${tag(p)}"` : m);
    if (out !== html) fs.writeFileSync(f, out);
  }
}
console.log(`Built ${built.length} pages -> dist/`);
