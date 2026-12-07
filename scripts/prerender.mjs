/**
 * Build-time prerender for SPA SEO.
 * Serves dist/, visits each public route, writes rendered HTML into dist/.
 */
import { preview } from "vite";
import puppeteer from "puppeteer";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

const ROUTES = [
  "/",
  "/gallery",
  "/styling",
  "/portfolio",
  "/about",
  "/events",
  "/faq",
  "/service-areas",
  "/contact",
];

function routeToFile(route) {
  if (route === "/") return path.join(dist, "index.html");
  return path.join(dist, route.replace(/^\//, ""), "index.html");
}

async function main() {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });
  } catch (err) {
    console.warn(
      "Prerender skipped — Chromium unavailable in this environment:",
      err.message
    );
    console.warn(
      "Optional: enable the Netlify Prerender extension at https://app.netlify.com/extensions/prerender"
    );
    return;
  }

  const server = await preview({
    root,
    configFile: path.join(root, "vite.config.js"),
    preview: { port: 4179, strictPort: true, host: "127.0.0.1" },
  });

  const base = "http://127.0.0.1:4179";

  try {
    for (const route of ROUTES) {
      const page = await browser.newPage();
      await page.goto(`${base}${route}`, {
        waitUntil: "networkidle0",
        timeout: 60000,
      });
      await new Promise((r) => setTimeout(r, 800));
      const html = await page.content();
      const out = routeToFile(route);
      await fs.mkdir(path.dirname(out), { recursive: true });
      await fs.writeFile(out, html, "utf8");
      console.log(`prerendered ${route} → ${path.relative(root, out)}`);
      await page.close();
    }
  } finally {
    await browser.close();
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
