import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export static HTML/CSS/JS + assets to `out/` for Cloudflare Workers Static Assets / Pages
  output: "export",
  // Keeps file tracing anchored to this project when parent directories have lockfiles
  outputFileTracingRoot: __dirname,
  // Required for static export & avoids paid image optimization proxies
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
