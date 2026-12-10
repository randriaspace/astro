import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const DEFAULT_ORIGIN =
  'https://ais-pre-47vpnktklw5v2krpuhcdm7-459031263726.europe-west2.run.app';

function resolveDeploymentOrigin(): string {
  const custom = process.env.VITE_SITE_URL?.trim();
  if (custom) {
    const withProtocol = /^https?:\/\//i.test(custom)
      ? custom
      : `https://${custom}`;
    return withProtocol.replace(/\/+$/, '');
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}`;
  }

  return DEFAULT_ORIGIN;
}

export default defineConfig(() => {
  const deploymentOrigin = resolveDeploymentOrigin();

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Updates canonical, OpenGraph, Twitter, JSON-LD, sitemap.xml, and robots.txt
      // automatically for Vercel or custom domain builds.
      {
        name: 'sync-deployment-origin',
        transformIndexHtml(html: string): string {
          if (deploymentOrigin === DEFAULT_ORIGIN) {
            return html;
          }
          return html.split(DEFAULT_ORIGIN).join(deploymentOrigin);
        },
        closeBundle(error?: Error): void {
          if (error || deploymentOrigin === DEFAULT_ORIGIN) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          for (const fileName of ['sitemap.xml', 'robots.txt']) {
            const targetFile = path.join(distDir, fileName);
            if (fs.existsSync(targetFile)) {
              const raw = fs.readFileSync(targetFile, 'utf8');
              if (raw.includes(DEFAULT_ORIGIN)) {
                fs.writeFileSync(
                  targetFile,
                  raw.split(DEFAULT_ORIGIN).join(deploymentOrigin),
                  'utf8'
                );
              }
            }
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates static HTML entry points and 404.html in dist/ so that typing
      // sub-routes like /education or reloading on any route never triggers a 404
      // on Vercel, Netlify, GitHub Pages, or any static hosting provider.
      {
        name: 'spa-routes-prerender',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) return;

          const htmlContent = fs.readFileSync(indexHtmlPath, 'utf8');

          // 1. Generate 404.html so static hosts automatically fallback to the SPA
          fs.writeFileSync(path.join(distDir, '404.html'), htmlContent, 'utf8');

          // 2. Pre-generate sub-routes so /education, /leadership, etc. load directly with 200 OK
          const routes = [
            'education',
            'leadership',
            'research',
            'skills',
            'experience',
            'contact',
          ];

          for (const route of routes) {
            const routeDir = path.join(distDir, route);
            if (!fs.existsSync(routeDir)) {
              fs.mkdirSync(routeDir, { recursive: true });
            }
            fs.writeFileSync(path.join(routeDir, 'index.html'), htmlContent, 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
