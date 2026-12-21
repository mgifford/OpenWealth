import { mkdir, copyFile, cp } from "node:fs/promises";
import { resolve } from "node:path";

const distRoot = resolve("dist");
await mkdir(distRoot, { recursive: true });
await mkdir(resolve(distRoot, "src"), { recursive: true });
await mkdir(resolve(distRoot, "examples"), { recursive: true });

// Baseline build copies starter assets so CI can validate build path.
await cp(resolve("src"), resolve(distRoot, "src"), { recursive: true });
await copyFile(resolve("index.html"), resolve(distRoot, "index.html"));
await copyFile(resolve("inflation-meter.html"), resolve(distRoot, "inflation-meter.html"));
await copyFile(resolve("liquidity-levers.html"), resolve(distRoot, "liquidity-levers.html"));
// Empty .gitkeep placeholders hold no content and should not ship in the site artifact.
await cp(resolve("examples"), resolve(distRoot, "examples"), {
  recursive: true,
  filter: (source) => !source.endsWith(".gitkeep")
});
await cp(resolve("practices"), resolve(distRoot, "practices"), { recursive: true });

console.log("Build complete: dist/");
