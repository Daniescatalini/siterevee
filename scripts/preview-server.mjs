import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2] || 4192);
const routes = new Map([
  ["/", "index.html"],
  ["/servicos", "services.html"],
  ["/projetos", "cases.html"],
  ["/cultura", "culture.html"],
  ["/sobre", "about.html"],
  ["/aplicar", "contact.html"],
  ["/journal", "journal.html"],
  ["/thejournal", "journal.html"],
  ["/daniela-escatalini", "daniela-escatalini.html"],
  ["/projetos/beleza-wellness", "case-beleza-wellness.html"],
  ["/projetos/zurali", "case-zurali.html"],
  ["/projetos/rallen", "case-rallen.html"],
  ["/projetos/unare", "case-unare.html"],
  ["/projetos/estamore", "case-estamore.html"],
  ["/projetos/curvas-e-cachos", "case-curvas-e-cachos.html"],
  ["/projetos/calari", "case-calari.html"],
  ["/projetos/instituto-moda-regenerativa", "case-instituto-moda-regenerativa.html"],
  ["/projetos/reuse-vintage", "case-reuse-vintage.html"],
]);
const redirects = new Map(
  fs.readFileSync(path.join(root, "_redirects"), "utf8").split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter(([, , status]) => status === "302!")
    .map(([from, to]) => [from, to]),
);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".otf": "font/otf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname).replace(/\/$/, "") || "/";
  const redirect = redirects.get(pathname);
  if (redirect) {
    response.writeHead(302, { Location: redirect });
    response.end();
    return;
  }

  let relativePath = routes.get(pathname);
  if (!relativePath && pathname.startsWith("/journal/")) relativePath = `journal-${pathname.slice("/journal/".length)}.html`;
  if (!relativePath && pathname.startsWith("/thejournal/")) relativePath = `journal-${pathname.slice("/thejournal/".length)}.html`;
  if (!relativePath) relativePath = pathname.replace(/^\//, "");

  const filePath = path.resolve(root, relativePath);
  if (!filePath.startsWith(`${root}${path.sep}`) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Página não encontrada.");
    return;
  }

  response.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Prévia Revee disponível em http://127.0.0.1:${port}`);
});
