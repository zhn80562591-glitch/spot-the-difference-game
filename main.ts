/**
 * Spot the Difference — 5 Worlds
 *
 * Entry point. Two ways to play:
 *   1. Browser (no build step): open `game/index.html` directly — fully offline.
 *   2. Node: `node main.ts` (Node >= 22, native type stripping) or `npm start`
 *      serves the same game at http://localhost:4173
 *
 * The game itself lives in game/index.html (single file, zero dependencies,
 * zero network calls). This file only provides the optional static server
 * plus the level metadata shared with the README.
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export interface LevelMeta {
  name: string;
  differences: number;
  timeSeconds: number;
}

export const LEVELS: LevelMeta[] = [
  { name: "Sunny Garden", differences: 6, timeSeconds: 90 },
  { name: "Beach Day", differences: 6, timeSeconds: 90 },
  { name: "City Night", differences: 6, timeSeconds: 100 },
  { name: "Deep Space", differences: 7, timeSeconds: 110 },
  { name: "Candy Land", differences: 7, timeSeconds: 110 },
];

export const TOTAL_DIFFERENCES: number = LEVELS.reduce(
  (sum: number, l: LevelMeta) => sum + l.differences,
  0,
);

const here: string = dirname(fileURLToPath(import.meta.url));
const port: number = Number(process.env.PORT ?? 4173);

const server = createServer(async (req, res) => {
  const url: string = (req.url ?? "/").split("?")[0];
  if (url === "/" || url === "/index.html" || url === "/game" || url === "/game/") {
    try {
      const html: Buffer = await readFile(join(here, "game", "index.html"));
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
    } catch {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end("game/index.html not found");
    }
    return;
  }
  if (url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, levels: LEVELS.length, differences: TOTAL_DIFFERENCES }));
    return;
  }
  res.writeHead(404, { "content-type": "text/plain" });
  res.end("not found");
});

server.listen(port, () => {
  console.log(`Spot the Difference (${LEVELS.length} levels, ${TOTAL_DIFFERENCES} differences)`);
  console.log(`Play at http://localhost:${port}`);
});
