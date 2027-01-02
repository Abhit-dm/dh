import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

// Serves the built single-page frontend for every page URL that is not an API route.
// Files in public/ (assets, images, robots.txt) are served by Next.js before this handler runs.
const appShellPath = path.join(process.cwd(), "public", "index.html");

export async function GET(request: Request) {
  const { pathname } = new URL(request.url);

  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return Response.json({ error: "Not found." }, { status: 404 });
  }

  const html = await readFile(appShellPath, "utf8");
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
    },
  });
}
