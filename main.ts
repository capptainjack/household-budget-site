/* main.ts — program entri Rumah Tangga Wijaya.
   Menyalin app/ dan screenshots/ dari repo ini ke direktori output,
   lalu menulis /output/dossier.json dari buildDossier.
   Node 22, stdlib saja. Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan
   /output dan MAKEFUN_BOT_DIR menggantikan direktori repo. */
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? resolve(".");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function countFiles(dir) {
  let total = 0;
  for (const name of readdirSync(dir).sort()) {
    const info = statSync(join(dir, name));
    total += info.isDirectory() ? countFiles(join(dir, name)) : 1;
  }
  return total;
}

function copyTree(srcDir, destDir) {
  mkdirSync(destDir, { recursive: true });
  const names = readdirSync(srcDir).sort();
  for (const name of names) {
    const src = join(srcDir, name);
    const dest = join(destDir, name);
    const info = statSync(src);
    if (info.isDirectory()) {
      copyTree(src, dest);
    } else if (info.isFile()) {
      copyFileSync(src, dest);
    }
  }
}

function main() {
  const appDir = join(BOT_DIR, "app");
  const shotsDir = join(BOT_DIR, "screenshots");
  if (!existsSync(appDir) || !existsSync(shotsDir)) {
    throw new Error("app/ atau screenshots/ tidak ditemukan di " + BOT_DIR);
  }
  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });
  copyTree(appDir, join(OUT_DIR, "app"));
  copyTree(shotsDir, join(OUT_DIR, "screenshots"));
  const dossier = buildDossier(OUT_DIR, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(OUT_DIR, "dossier.json"), dossier);
  console.log("wrote " + OUT_DIR + "/dossier.json from " +
    countFiles(join(OUT_DIR, "app")) + " app files and " +
    countFiles(join(OUT_DIR, "screenshots")) + " screenshots");
}

main();
