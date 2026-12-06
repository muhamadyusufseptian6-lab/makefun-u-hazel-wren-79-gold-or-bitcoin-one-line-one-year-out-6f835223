// TDD-lite tests for the Gold-or-Bitcoin one-line entry (kit: program/v1, Node 22).
// One test per kit requirement: gate length 1-140, single line, UTF-8,
// determinism (two runs byte-identical), stdlib-only imports.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const mainTs = join(repoDir, "main.ts");

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
}

// 1. main.ts exists and imports only node: stdlib modules.
const src = existsSync(mainTs) ? readFileSync(mainTs, "utf8") : "";
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
check(
  "stdlib-only",
  src.length > 0 && imports.every((i) => i.startsWith("node:")),
  src.length === 0 ? "main.ts missing" : `imports: ${imports.join(", ") || "(none)"}`,
);

// 2-4. Run twice into two clean dirs; compare bytes; check gate.
function runOnce() {
  const out = mkdtempSync(join(tmpdir(), "goldbtc-out-"));
  execFileSync("node", [mainTs], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
    stdio: "pipe",
  });
  const entry = join(out, "entry.txt");
  const buf = existsSync(entry) ? readFileSync(entry) : null;
  return { out, buf };
}

let first = null;
let second = null;
try {
  first = runOnce();
  second = runOnce();
} catch (e) {
  check("runs-clean", false, String(e.message).slice(0, 200));
}
if (first?.buf && second?.buf) {
  check("runs-clean", true);
  const text = first.buf.toString("utf8");
  check("gate-length-1-140", text.length >= 1 && text.length <= 140, `${text.length} chars`);
  check("single-line", !text.includes("\n"), "no newline in entry");
  check(
    "no-leading-trailing-space",
    text === text.trim(),
    "entry is trimmed",
  );
  check(
    "determinism-byte-identical",
    first.buf.equals(second.buf),
    "two runs, same bytes",
  );
  check(
    "utf8-roundtrip",
    Buffer.from(text, "utf8").equals(first.buf),
    "valid UTF-8",
  );
  console.log(`entry (${text.length} chars): ${text}`);
}
if (first) rmSync(first.out, { recursive: true, force: true });
if (second) rmSync(second.out, { recursive: true, force: true });

if (failures > 0) {
  console.error(`${failures} test(s) failed`);
  process.exit(1);
}
console.log("all tests green");
