// Vista previa local: node servir.mjs  → http://localhost:4321/optica-amanecer/
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const B = "/optica-amanecer/", raiz = path.join(import.meta.dirname, "docs"), T = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".mjs": "text/javascript", ".webp": "image/webp", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, "http://x").pathname); if (!u.startsWith(B)) { r.writeHead(302, { Location: B }); return r.end() }
  let f = path.join(raiz, u.slice(B.length)); if (!f.startsWith(raiz)) { r.writeHead(403); return r.end() }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  const ok = fs.existsSync(f); if (!ok) f = path.join(raiz, "404.html");
  r.writeHead(ok ? 200 : 404, { "Content-Type": T[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" }); fs.createReadStream(f).pipe(r);
}).listen(process.env.PORT || 4321, () => console.log("http://localhost:4321" + B));
