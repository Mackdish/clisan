// Runs before `vite dev` and `vite build`; writes public/sitemap.xml.
import { writeFileSync } from "fs";
import { resolve } from "path";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

const staticPaths = [
  "/",
  "/about",
  "/founders",
  "/process",
  "/get-involved",
  "/solutions",
  "/industries",
  "/projects",
  "/programs",
  "/blog",
  "/faq",
  "/resources/downloads",
  "/contact",
  "/privacy",
  "/terms",
  "/data-protection",
];

const solutionSlugs = [
  "ict-consultancy",
  "software-development",
  "network-installation",
  "ict-hardware",
  "cloud-solutions",
  "cybersecurity",
  "website-development",
  "managed-it-support",
  "cctv-installation",
];

const industrySlugs = [
  "education", "healthcare", "government", "ngos", "smes",
  "retail", "manufacturing", "finance", "agriculture",
];

const projectSlugs = [
  "county-office-network-rollout",
  "sacco-core-system-modernisation",
  "school-computer-lab-rollout",
  "retail-chain-cctv-and-pos",
  "clinic-emr-and-network",
  "ngo-me-platform",
];

const entries = [
  ...staticPaths.map((p) => ({ path: p, changefreq: "weekly", priority: p === "/" ? "1.0" : "0.7" })),
  ...solutionSlugs.map((s) => ({ path: `/solutions/${s}`, changefreq: "monthly", priority: "0.8" })),
  ...industrySlugs.map((s) => ({ path: `/industries/${s}`, changefreq: "monthly", priority: "0.6" })),
  ...projectSlugs.map((s) => ({ path: `/projects/${s}`, changefreq: "monthly", priority: "0.6" })),
];

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...entries.map(
    (e) =>
      `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
  ),
  `</urlset>`,
].join("\n");

writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${entries.length} entries)`);
