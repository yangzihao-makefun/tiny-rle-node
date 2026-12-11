// Entrypoint shim: the golfed entry is main.mjs; this file runs the
// same run-length encoding so any harness finds a root entrypoint.
// Reads /input/<id>.in (T then T uppercase strings), writes the
// <count><char> encoding of each string to /output/<id>.out.
// Revised: explicit loop instead of the golfed one-liner, same output.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";

mkdirSync("/output", { recursive: true });
for (const f of readdirSync("/input")) {
  if (!f.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + f, "utf8").trim().split("\n");
  const t = Number(lines[0]);
  const out = lines
    .slice(1, 1 + t)
    .map((s) => s.replace(/(.)\1*/g, (m, c) => m.length + c))
    .join("\n");
  writeFileSync("/output/" + f.slice(0, -3) + ".out", out + "\n");
}
