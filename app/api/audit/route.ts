import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isPublicHost(host: string) {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h === "::1") return false;
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(h)) {
    const p = h.split(".").map(Number);
    if (p.some(n => n > 255)) return false;
    return !(p[0] === 10 || p[0] === 127 || p[0] === 0 || (p[0] === 169 && p[1] === 254) || (p[0] === 172 && p[1] >= 16 && p[1] <= 31) || (p[0] === 192 && p[1] === 168));
  }
  return true;
}
function count(html: string, re: RegExp) { return [...html.matchAll(re)].length; }
function strip(html: string) { return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); }
function issue(title: string, severity: "High" | "Medium" | "Low", detail: string, fix: string) { return { title, severity, detail, fix }; }

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const raw = String(body.url || "").trim();
    let target: URL;
    try { target = new URL(raw.includes("://") ? raw : "https://" + raw); } catch { return NextResponse.json({ error: "Enter a valid website URL." }, { status: 400 }); }
    if (!["http:", "https:"].includes(target.protocol) || !isPublicHost(target.hostname)) return NextResponse.json({ error: "Only public HTTP/HTTPS websites can be audited." }, { status: 400 });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    let response: Response;
    try {
      response = await fetch(target.toString(), { signal: controller.signal, redirect: "manual", headers: { "User-Agent": "SEOAIProBot/1.0 (+https://seo-ai-pro-app.onrender.com)" } });
      if ([301,302,303,307,308].includes(response.status)) {
        const loc = response.headers.get("location");
        if (!loc) return NextResponse.json({ error: "Website redirected without a valid destination." }, { status: 422 });
        const next = new URL(loc, target);
        if (!isPublicHost(next.hostname) || !["http:","https:"].includes(next.protocol)) return NextResponse.json({ error: "Redirect to a non-public host was blocked." }, { status: 400 });
        response = await fetch(next, { signal: controller.signal, redirect: "manual", headers: { "User-Agent": "SEOAIProBot/1.0" } });
        target = next;
      }
    } finally { clearTimeout(timeout); }
    if (!response.ok) return NextResponse.json({ error: `Website returned HTTP ${response.status}. Check that it is publicly accessible.` }, { status: 422 });
    const type = response.headers.get("content-type") || "";
    if (!type.includes("text/html")) return NextResponse.json({ error: "The URL did not return an HTML page." }, { status: 422 });
    const html = (await response.text()).slice(0, 2_000_000);
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g," ").trim() || "";
    const description = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i)?.[1] || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i)?.[1] || "";
    const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] || "";
    const h1 = count(html, /<h1\b/gi), h2 = count(html, /<h2\b/gi), images = count(html, /<img\b/gi), alt = count(html, /<img\b[^>]*\balt\s*=/gi);
    const links = count(html, /<a\b[^>]*href\s*=/gi);
    const words = strip(html).split(/\s+/).filter(Boolean).length;
    const issues = [];
    if (!title) issues.push(issue("Missing page title", "High", "No HTML title tag was found.", "Add a unique, descriptive title that explains the page topic."));
    else if (title.length < 30 || title.length > 60) issues.push(issue("Title length needs review", "Low", `Title is ${title.length} characters; a common guideline is roughly 30–60.`, "Rewrite it to be concise, specific, and compelling."));
    if (!description) issues.push(issue("Missing meta description", "Medium", "No meta description was found.", "Write a unique summary that accurately describes the page and encourages clicks."));
    else if (description.length < 70 || description.length > 160) issues.push(issue("Meta description length needs review", "Low", `Description is ${description.length} characters; a common guideline is roughly 70–160.`, "Make the snippet informative and concise."));
    if (!h1) issues.push(issue("Missing H1 heading", "High", "No H1 heading was detected.", "Add one clear primary heading that describes the page."));
    if (h1 > 1) issues.push(issue("Multiple H1 headings", "Low", `${h1} H1 elements were detected.`, "Check the heading hierarchy and use headings that reflect the content structure."));
    if (!canonical) issues.push(issue("Canonical URL not found", "Medium", "No canonical link element was detected.", "Add an absolute canonical URL when this page should have a preferred indexable URL."));
    if (images > alt) issues.push(issue("Images missing alt attributes", "Medium", `${images-alt} of ${images} images have no alt attribute.`, "Add descriptive alt text to informative images and empty alt text to decorative images."));
    if (words < 300) issues.push(issue("Limited visible page text", "Low", `Approximately ${words} words were detected in the HTML response.`, "Ensure the page provides enough useful content to satisfy its search intent; word count alone is not a ranking factor."));
    if (!html.match(/application\/ld\+json/i)) issues.push(issue("No JSON-LD structured data detected", "Low", "No JSON-LD script was found in the page HTML.", "Add only valid schema types that accurately represent the page."));
    const score = Math.max(0, Math.round(100 - issues.reduce((n, x) => n + (x.severity === "High" ? 18 : x.severity === "Medium" ? 10 : 4), 0)));
    const robotsUrl = new URL("/robots.txt", target.origin);
    const sitemapUrl = new URL("/sitemap.xml", target.origin);
    const [robotsRes, sitemapRes] = await Promise.all([
      fetch(robotsUrl, { signal: AbortSignal.timeout(5000) }).catch(() => null),
      fetch(sitemapUrl, { signal: AbortSignal.timeout(5000) }).catch(() => null)
    ]);
    const robotsFound = !!robotsRes?.ok, sitemapFound = !!sitemapRes?.ok;
    if (!robotsFound) issues.push(issue("robots.txt not found", "Low", "The standard /robots.txt URL did not return a successful response.", "Publish a robots.txt file that allows intended crawling and references your sitemap."));
    if (!sitemapFound) issues.push(issue("sitemap.xml not found at standard path", "Low", "The standard /sitemap.xml URL did not return a successful response.", "Publish an XML sitemap and submit its URL in Google Search Console."));
    return NextResponse.json({
      url: target.toString(), checkedAt: new Date().toISOString(), status: response.status, score,
      metrics: { titleLength: title.length, descriptionLength: description.length, h1, h2, images, imagesMissingAlt: Math.max(0, images-alt), internalAndExternalLinks: links, visibleWords: words, robotsFound, sitemapFound, canonicalFound: !!canonical },
      page: { title, description, canonical }, issues,
      note: "This is an automated, single-page technical check. It does not replace Google Search Console, Core Web Vitals field data, backlink data, or a full site crawl."
    });
  } catch (e) {
    const message = e instanceof Error && e.name === "AbortError" ? "The website took too long to respond." : "Could not audit this website. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
