import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(fileURLToPath(new URL("../dist/", import.meta.url)));
assert.ok(existsSync(root), "Missing dist folder");
assert.ok(existsSync(path.join(root, "index.html")), "Missing index.html");

const htmlFiles = readdirSync(root, { recursive: true }).filter((f) =>
  String(f).endsWith(".html")
);
assert.ok(htmlFiles.length > 0, "No HTML pages built");
console.log(`Build verified: ${htmlFiles.length} HTML file(s) generated.`);
