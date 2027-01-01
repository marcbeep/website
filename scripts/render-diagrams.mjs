// Renders each _includes/diagrams/*.mmd to an .svg beside it.
// Run `npm run diagrams` after editing one. Pages inline the SVG so it can use the site's font.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";
import mermaid from "mermaid";

const DIR = new URL("../_includes/diagrams/", import.meta.url);
const INK = "#1f1e1d";
const PAPER = "#faf9f5";
const CLAY = "#c96442";

mermaid.initialize({
  startOnLoad: false,
  theme: "base",
  fontFamily: "Geist, sans-serif",
  themeVariables: {
    primaryColor: PAPER,
    primaryBorderColor: INK,
    primaryTextColor: INK,
    lineColor: CLAY,
    edgeLabelBackground: PAPER,
    noteBkgColor: PAPER,
    noteBorderColor: CLAY,
    noteTextColor: INK,
    signalColor: CLAY,
  },
});

for (const file of await readdir(DIR)) {
  if (!file.endsWith(".mmd")) continue;
  const name = basename(file, ".mmd");
  const { svg } = await mermaid.render(`diagram-${name}`, await readFile(new URL(file, DIR), "utf8"));
  await writeFile(new URL(`${name}.svg`, DIR), `${svg}\n`);
  console.log(`${name}.svg`);
}
