import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, readFileSync } from "node:fs";
import { isAbsolute, relative, resolve } from "node:path";
import { isPathologySvgScientificallyAllowed } from "./src/shared/lib/pathologySvgSafety.js";

// Data-driven PENDING policy, unified across Histology AND Pathology: any image
// whose data record is PENDING_HUMAN_VALIDATION is study-only (visible in dev for
// owner/expert review) and is kept OUT of the production build until a human
// validates it. Determined from the actual data, not from a filename/suffix.
function collectPendingImageUrls() {
  const urls = new Set();
  for (const file of ["src/data/histology.json", "src/data/pathology.json"]) {
    try {
      const data = JSON.parse(readFileSync(file, "utf8"));
      for (const item of data.items || []) {
        const img = item.image;
        if (!img || !img.url) continue;
        const pending = img.scientificValidation === "PENDING_HUMAN_VALIDATION"
          || (typeof img.quizEligibility === "string" && img.quizEligibility.startsWith("PENDING_HUMAN_VALIDATION"));
        if (pending) urls.add(img.url);
      }
    } catch { /* data file unreadable at config time — fall through */ }
  }
  return urls;
}
const pendingImageUrls = collectPendingImageUrls();

const excludedImages = new Set([
  "images/pathology/celiac-disease-photo.jpg",
  "images/pathology/hodgkin-lymphoma-photo.jpg",
  "images/pathology/hepatocellular-carcinoma-photo.jpg",
  "images/pathology/bronchogenic-carcinoma-photo.jpg",
  "images/pathology/papillary-thyroid-carcinoma-photo.jpg",
  "images/pathology/iron-deficiency-anemia-photo.jpg",
  "images/pathology/pancreatic-ductal-adenocarcinoma-photo.jpg",
  "images/pathology/amyloidosis-photo.jpg",
  "images/pathology/acute-leukemia-aml-all-photo.jpg",
]);

function filteredPublicAssets() {
  let config;
  return {
    name: "filtered-public-assets",
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      if (config.command !== "build" || !config.publicDir) return;
      const output = resolve(config.root, config.build.outDir);
      const publicRelative = relative(config.publicDir, output);
      if (!publicRelative || (!publicRelative.startsWith("..") && !isAbsolute(publicRelative))) {
        throw new Error("Build output must be outside the public asset directory");
      }
      cpSync(config.publicDir, output, {
        recursive: true,
        filter: (source) => {
          const path = relative(config.publicDir, source).replaceAll("\\", "/");
          const rel = `/${path}`;
          // Review build only (REVIEW_BUILD=1): include EVERY public asset, so a
          // private expert-review deploy shows the PENDING images too. Never set
          // for a real production deploy — the gates below are the default.
          if (process.env.REVIEW_BUILD === "1") return true;
          // Primary rule: data-driven PENDING exclusion (Histology + Pathology).
          if (pendingImageUrls.has(rel)) return false;
          // Backstop (not the sole criterion): orphaned study-photo files — e.g. an
          // image detached from its topic for a scientific mismatch whose file is
          // retained for review — must also never reach production.
          if (/^images\/(?:pathology|histology)\/.*-(?:real|photo)\.(?:jpg|png)$/i.test(path)) return false;
          return !excludedImages.has(path) && isPathologySvgScientificallyAllowed(rel);
        },
      });
    },
  };
}

// Reject malformed quiz URLs before Vite's HTML fallback decodes them.
export function safeQuizUrls() {
  const install = (server) => { server.middlewares.use((req, res, next) => {
    if (!/^\/quiz(?:\/|[?#]|$)/.test(req.url || "")) return next();
    try { decodeURI(req.url); } catch {
      res.statusCode = 302;
      res.setHeader("Location", "/quiz");
      res.end();
      return;
    }
    next();
  }); };
  return { name: "safe-quiz-urls", configureServer: install, configurePreviewServer: install };
}

export default defineConfig({
  plugins: [safeQuizUrls(), react(), filteredPublicAssets()],
  build: { copyPublicDir: false },
});
