// Builds the whole website for a single Node.js host: the Vite frontend is built
// from the repository root and copied into the API's public folder, then the
// Next.js API (which also serves that public folder) is built.
import { cp, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoDir = path.resolve(serverDir, "..");
const isWindows = process.platform === "win32";

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit", shell: isWindows });
  if (result.status !== 0) {
    throw new Error(`"${command} ${args.join(" ")}" failed in ${cwd}`);
  }
}

run("npm", ["ci", "--no-audit", "--no-fund"], repoDir);
run("npm", ["run", "build"], repoDir);

// Replace only the frontend output; the API's own public files (SVG icons) stay.
const publicDir = path.join(serverDir, "public");
await rm(path.join(publicDir, "assets"), { recursive: true, force: true });
await rm(path.join(publicDir, "images"), { recursive: true, force: true });
await cp(path.join(repoDir, "dist"), publicDir, { recursive: true });

run("npm", ["run", "build"], serverDir);
