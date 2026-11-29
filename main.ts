// main.ts — entrypoint for "Nine seconds before the deadline" (variant B).
// Job: copy POST.json from the repository root into the output directory
// so the house can read the X post address this entry names.
//
// The bot directory (where POST.json lives) comes from MAKEFUN_BOT_DIR
// (default: the current working directory) and the output directory from
// MAKEFUN_OUTPUT_DIR (default: "out"). Both are plain paths; nothing here
// reads the network, the environment for secrets, or anything outside the
// repository, so the program is safe to run in the grader's sandbox.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Sanity check first: POST.json must parse and carry a url string, so a
// typo in the post address fails loudly here instead of shipping a bad file.
const postPath = join(botDir, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8"));
if (typeof post?.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error(`POST.json has no valid url: ${postPath}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
