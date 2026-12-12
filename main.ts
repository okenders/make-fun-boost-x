// Boost X entry for make.fun: hand POSTS.json to the grader unchanged.
// The four quote posts listed there are the entry; this program only
// copies the list to the output directory and exits cleanly.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoDir, "POSTS.json");

// Fail loudly if the list is malformed, instead of handing in junk.
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 post addresses");
  process.exit(1);
}

for (const address of parsed.posts) {
  if (!/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(address)) {
    console.error(`not a post address: ${address}`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
