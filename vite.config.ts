import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import {
  CHILD_SAFETY_DESCRIPTION,
  CHILD_SAFETY_TITLE,
  childSafetyPrerenderHtml,
} from "./src/constants/childSafety";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function prerenderChildSafetyHtml(): Plugin {
  return {
    name: "prerender-child-safety-html",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist");
      const source = path.join(dist, "index.html");
      if (!fs.existsSync(source)) {
        throw new Error("prerender-child-safety-html: dist/index.html missing");
      }

      let html = fs.readFileSync(source, "utf8");
      const title = escapeHtml(CHILD_SAFETY_TITLE);
      const description = escapeHtml(CHILD_SAFETY_DESCRIPTION);
      html = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
      html = html.replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${description}" />`,
      );
      html = html.replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
        `<meta property="og:title" content="${title}" />`,
      );
      html = html.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
        `<meta property="og:url" content="https://biffle.ai/child-safety" />`,
      );
      html = html.replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
        `<meta name="twitter:title" content="${title}" />`,
      );
      if (!html.includes('rel="canonical"')) {
        html = html.replace(
          "</title>",
          `</title>\n    <link rel="canonical" href="https://biffle.ai/child-safety" />`,
        );
      }
      html = html.replace(
        '<div id="root"></div>',
        `<div id="root">${childSafetyPrerenderHtml()}</div>`,
      );

      const dir = path.join(dist, "child-safety");
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), html);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), prerenderChildSafetyHtml()],
  server: {
    // ngrok / Cloudflare Tunnel and other dev proxies use changing hostnames
    allowedHosts: true,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
