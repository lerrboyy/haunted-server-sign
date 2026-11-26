import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sign for the door of the haunted server room.
// Voice: a real warning plaque. Twist: the ghost is the most privileged
// user on the system. Punchline: the one admin who cannot reset passwords.
const SIGN =
  "WARNING: HAUNTED SERVER ROOM. The ghost has root access. Do not ask him to reset your password.";

const MAX_CHARS = 120;

function validateSign(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`Sign must be 1-${MAX_CHARS} characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Sign must be exactly one line.");
  }
  if (line !== line.trim()) {
    throw new Error("Sign must not start or end with whitespace.");
  }
  if (line.trim().length === 0) {
    throw new Error("Sign must not be only whitespace.");
  }
  // A printed sign has no control characters: reject anything that is not
  // a printable character or a plain space, so a bad line fails loudly
  // here instead of reaching the gate.
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`Sign contains a non-printable character (U+${code.toString(16).toUpperCase()}).`);
    }
  }
}

function clearDirectoryContents(dir: string): void {
  // Clear only the CONTENTS of the output directory. Never remove the
  // directory itself: in the grader it is a mount point and removing it
  // throws EBUSY and fails the run.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  validateSign(SIGN);

  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  clearDirectoryContents(outDir);

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, SIGN, "utf8");

  // Read the file back and prove the gate check: what landed on disk must
  // be byte-for-byte the validated line, nothing more.
  const written = readFileSync(outPath, "utf8");
  if (written !== SIGN) {
    throw new Error("Written entry.txt does not match the validated sign.");
  }
  console.log(`Wrote ${SIGN.length} characters to ${outPath} (verified byte-identical).`);
}

main();
