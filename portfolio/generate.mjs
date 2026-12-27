import { projects } from "./src/data.js";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
mkdirSync("dist/projects", { recursive: true });
for (const p of projects)
  writeFileSync(
    "dist" + p.link,
    readFileSync("dist/index.html", "utf8").replace(
      /<title>.*?<\/title>/,
      "<title>" + p.title + " · Aynslie Lin</title>",
    ),
  );
writeFileSync("dist/.nojekyll", "");
