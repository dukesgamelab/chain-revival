import type { IncomingMessage, ServerResponse } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";

export const BROWSER_SOCKET_PATH = "/game/ws";
export const browserGameEnabled = process.env.WEB_GAME_ENABLED === "1";

/** Browser entry uses the same origin as the build. Native connections keep their existing URL. */
export function allowSocketRequest(req: IncomingMessage, enabled = browserGameEnabled): boolean {
  if (req.url?.split("?", 1)[0] !== BROWSER_SOCKET_PATH) return true;
  if (!enabled || typeof req.headers.origin !== "string" || !req.headers.host) return false;
  try {
    const origin = new URL(req.headers.origin);
    return origin.host === req.headers.host && (
      origin.protocol === "https:" ||
      (origin.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname))
    );
  } catch {
    return false;
  }
}

const ASSET_TYPES = new Map([
  [".html", "text/html; charset=utf-8"], [".js", "text/javascript; charset=utf-8"],
  [".wasm", "application/wasm"], [".pck", "application/octet-stream"], [".png", "image/png"],
]);

/** Only the flat, generated Godot bundle. Never fall back to the website HTML for missing assets. */
export async function serveBrowserGame(req: IncomingMessage, res: ServerResponse, dir: string): Promise<boolean> {
  const path = (req.url ?? "/").split("?", 1)[0];
  const status = path === "/api/browser-game";
  if (!status && !path.startsWith("/game/")) return false;
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { ...headers, Allow: "GET, HEAD" }).end();
    return true;
  }
  if (status) {
    const ready = browserGameEnabled && await Promise.all(["index.html", "index.js", "index.wasm", "index.pck"]
      .map(name => stat(join(dir, name)).then(s => s.isFile() && s.size > 0, () => false))).then(entries => entries.every(Boolean));
    res.writeHead(200, { ...headers, "Content-Type": "application/json" });
    res.end(req.method === "HEAD" ? undefined : JSON.stringify({ ready }));
    return true;
  }
  const file = path === "/game/" ? "index.html" : path.slice("/game/".length);
  const ext = file.substring(file.lastIndexOf("."));
  const type = ASSET_TYPES.get(ext);
  if (!browserGameEnabled || !/^index(?:\.[A-Za-z0-9_-]+)+$/.test(file) || !type) {
    res.writeHead(404, headers).end();
    return true;
  }
  const fullPath = join(dir, file);
  const info = await stat(fullPath).catch(() => null);
  if (!info?.isFile()) {
    res.writeHead(404, headers).end();
    return true;
  }
  res.writeHead(200, { ...headers, "Cache-Control": "no-cache", "Content-Type": type, "Content-Length": info.size });
  if (req.method === "HEAD") res.end();
  else await pipeline(createReadStream(fullPath), res).catch(() => res.destroy());
  return true;
}
