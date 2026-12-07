import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import vm from "node:vm";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const CONFIG_PATH = path.join(ROOT_DIR, "js", "config.js");
const STUDIO_PATH = path.join(__dirname, "preview-studio.html");
const DEFAULT_PORT = Number(process.env.PORT) || 4173;
const SHOULD_OPEN = process.argv.includes("--open");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

const HOT_RELOAD_SNIPPET = `
<script data-hot-reload>
(() => {
  if (window.__HOT_RELOAD_ACTIVE__) return;
  window.__HOT_RELOAD_ACTIVE__ = true;

  const toast = document.createElement("div");
  toast.setAttribute("aria-live", "polite");
  Object.assign(toast.style, {
    position: "fixed",
    right: "14px",
    bottom: "14px",
    zIndex: "99999",
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(6, 9, 19, 0.9)",
    border: "1px solid rgba(56, 189, 248, 0.45)",
    color: "#e0f2fe",
    fontFamily: "system-ui, sans-serif",
    fontSize: "12px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
    pointerEvents: "none",
    opacity: "0",
    transition: "opacity 0.2s ease"
  });
  document.body.appendChild(toast);

  let hideTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.style.opacity = "1";
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { toast.style.opacity = "0"; }, 1800);
  }

  function hotSwapCss(file) {
    const links = document.querySelectorAll('link[rel="stylesheet"]');
    let swapped = false;
    links.forEach((link) => {
      const rawHref = link.getAttribute("href") || "";
      const cleanHref = rawHref.split("?")[0];
      if (!file || cleanHref.endsWith(file) || file.endsWith(cleanHref)) {
        const nextUrl = cleanHref + "?hr=" + Date.now();
        const clone = link.cloneNode();
        clone.href = nextUrl;
        clone.onload = () => link.remove();
        link.after(clone);
        swapped = true;
      }
    });
    if (!swapped) {
      window.location.reload();
      return;
    }
    showToast("⚡ CSS actualizado: " + (file || "estilos"));
  }

  function connect() {
    const es = new EventSource("/__hotreload/events");
    es.addEventListener("change", (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.type === "css") {
          hotSwapCss(data.file);
        } else {
          showToast("↻ Recargando: " + (data.file || "sitio"));
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
    });
    es.onerror = () => {
      es.close();
      setTimeout(connect, 1200);
    };
  }

  connect();
})();
</script>
`;

const clients = new Set();
const debounceTimers = new Map();

function broadcastChange(relPath) {
  const normalized = relPath.replace(/\\/g, "/");
  const ext = path.extname(normalized).toLowerCase();
  const payload = JSON.stringify({
    type: ext === ".css" ? "css" : "reload",
    file: normalized,
    timestamp: new Date().toLocaleTimeString("es-MX", { hour12: false })
  });

  for (const res of clients) {
    try {
      res.write(`event: change\ndata: ${payload}\n\n`);
    } catch {
      clients.delete(res);
    }
  }
}

function startWatcher() {
  try {
    fs.watch(ROOT_DIR, { recursive: true }, (_eventType, filename) => {
      if (!filename) return;
      const rel = String(filename).replace(/\\/g, "/");
      if (
        rel.startsWith(".git/") ||
        rel === ".git" ||
        rel.startsWith("node_modules/") ||
        rel.endsWith(".tmp")
      ) {
        return;
      }

      clearTimeout(debounceTimers.get(rel));
      debounceTimers.set(
        rel,
        setTimeout(() => {
          debounceTimers.delete(rel);
          broadcastChange(rel);
        }, 75)
      );
    });
  } catch (err) {
    console.warn("Advertencia al iniciar watcher:", err.message);
  }
}

function readInvitationConfig() {
  const source = fs.readFileSync(CONFIG_PATH, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 500 });
  return sandbox.window.INVITATION_CONFIG || {};
}

function writeInvitationConfig(nextConfig) {
  const content = [
    "// Configuración central de la invitación.",
    "// Puedes editar este archivo directamente o usar la herramienta /preview para actualizarlo con hot-reload.",
    `window.INVITATION_CONFIG = ${JSON.stringify(nextConfig, null, 2)};`,
    ""
  ].join("\n");
  fs.writeFileSync(CONFIG_PATH, content, "utf8");
}

function readJsonBody(req, maxBytes = 65536) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function getLanIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

function openBrowserUrl(url) {
  if (process.platform === "win32") {
    spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
  } else if (process.platform === "darwin") {
    spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
  } else {
    spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
  }
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || "/", "http://localhost");
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === "/__hotreload/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
      Connection: "keep-alive"
    });
    res.write("retry: 1000\n\n");
    clients.add(res);
    req.on("close", () => clients.delete(res));
    return;
  }

  if (pathname === "/__api/info" && req.method === "GET") {
    const addr = server.address();
    const port = typeof addr === "object" && addr ? addr.port : DEFAULT_PORT;
    const lanIp = getLanIp();
    sendJson(res, 200, {
      port,
      localUrl: `http://localhost:${port}`,
      previewUrl: `http://localhost:${port}/preview`,
      lanUrl: lanIp ? `http://${lanIp}:${port}` : null
    });
    return;
  }

  if (pathname === "/__api/config" && req.method === "GET") {
    try {
      sendJson(res, 200, readInvitationConfig());
    } catch (err) {
      sendJson(res, 500, { error: err.message });
    }
    return;
  }

  if (pathname === "/__api/config" && req.method === "POST") {
    try {
      const incoming = await readJsonBody(req);
      if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
        sendJson(res, 400, { error: "Se esperaba un objeto de configuración." });
        return;
      }
      const current = readInvitationConfig();
      const merged = { ...current, ...incoming };
      writeInvitationConfig(merged);
      sendJson(res, 200, { ok: true, config: merged });
    } catch (err) {
      sendJson(res, 400, { error: err.message });
    }
    return;
  }

  if (pathname === "/preview" || pathname === "/__preview") {
    try {
      const studioHtml = fs.readFileSync(STUDIO_PATH, "utf8");
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      });
      res.end(studioHtml);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("No se encontró preview-studio.html");
    }
    return;
  }

  const safePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const resolvedPath = path.resolve(ROOT_DIR, safePath);
  const relToRoot = path.relative(ROOT_DIR, resolvedPath);

  if (
    relToRoot.startsWith("..") ||
    path.isAbsolute(relToRoot) ||
    relToRoot.startsWith(".git") ||
    relToRoot.startsWith("scripts")
  ) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Acceso denegado");
    return;
  }

  fs.readFile(resolvedPath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 - Archivo no encontrado");
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    if (ext === ".html") {
      const html = content.toString("utf8");
      const injected = html.includes("</body>")
        ? html.replace("</body>", `${HOT_RELOAD_SNIPPET}</body>`)
        : html + HOT_RELOAD_SNIPPET;

      res.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": "no-store"
      });
      res.end(injected);
      return;
    }

    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "no-store"
    });
    res.end(content);
  });
});

function onListening() {
  const addr = server.address();
  const activePort = typeof addr === "object" && addr ? addr.port : DEFAULT_PORT;
  const lanIp = getLanIp();

  console.log("");
  console.log("  ⚡ Invitación Doydo — Servidor Hot-Reload activo");
  console.log(`  • Sitio en vivo:    http://localhost:${activePort}/`);
  console.log(`  • Preview Studio:   http://localhost:${activePort}/preview`);
  if (lanIp) {
    console.log(`  • Red local (móvil): http://${lanIp}:${activePort}/`);
  }
  console.log("  • Observando cambios en HTML, CSS y JS automáticamente...");
  console.log("");

  if (SHOULD_OPEN) {
    openBrowserUrl(`http://localhost:${activePort}/preview`);
  }
}

function listenWithFallback(port) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && port !== 0) {
      console.warn(`Puerto ${port} ocupado; buscando puerto libre...`);
      listenWithFallback(0);
    } else {
      console.error("Error al iniciar servidor:", err);
      process.exit(1);
    }
  });

  server.listen(port, "0.0.0.0");
}

server.once("listening", onListening);
startWatcher();
listenWithFallback(DEFAULT_PORT);
