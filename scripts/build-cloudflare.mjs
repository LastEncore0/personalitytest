import { cp, mkdir, rm } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { buildSubtypes } from "./build-subtypes.mjs";
import { buildLandingCopy } from "./build-landing-copy.mjs";
import { buildHomepages } from "./build-home.mjs";
import { buildCharacterReadings } from "./build-characterreadings.mjs";

const projectRoot = resolve(import.meta.dirname, "..");
const outputDirectory = resolve(projectRoot, ".cloudflare-stage");

if (basename(outputDirectory) !== ".cloudflare-stage") {
  throw new Error(`Refusing to clean unexpected output directory: ${outputDirectory}`);
}

const files = [
  "theory.html",
  "jung-functions.html",
  "ai-personality-blind-test.html",
  "characterreadings-methodology.html",
  "characterreadings-methodology.css",
  "article.css",
  "subtype-summaries.mjs",
  "content-locales.mjs",
  "404.html",
  "favicon.ico",
  "theme.css",
  "polish.css",
  "mainscript.js",
  "cn_text.js",
  "cn_enneagram.js",
  "cn.json",
  "vuescript.js",
  "legacy-language.mjs",
  "vuei18n.js",
  "seo.mjs",
  "robots.txt",
  "sitemap.xml",
];

const directories = ["vendor", "img", "sound", "subtypes", "zh", "en", "ja", "characterreadings"];

await buildSubtypes();
const landingCopy = await buildLandingCopy();

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of files) {
  await cp(resolve(projectRoot, file), resolve(outputDirectory, file));
}

for (const directory of directories) {
  await cp(resolve(projectRoot, directory), resolve(outputDirectory, directory), {
    recursive: true,
    filter: (src) => !(directory === "img" && /[\\/]img[\\/](?:S[opx]|[TFNS][ie]-[NSTF])$/.test(src)) && !src.endsWith(".db") && !src.includes("__pycache__"),
  });
}

await buildHomepages(projectRoot, outputDirectory, landingCopy);
await buildCharacterReadings(projectRoot, outputDirectory);

console.log(`Cloudflare assets prepared in ${outputDirectory}`);
