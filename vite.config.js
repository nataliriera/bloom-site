import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sitemap from "vite-plugin-sitemap";

const ROUTES = [
  "/",
  "/gallery",
  "/styling",
  "/portfolio",
  "/about",
  "/events",
  "/faq",
  "/service-areas",
  "/contact",
];

export default defineConfig({
  plugins: [
    react(),
    sitemap({
      hostname: "https://bloomflowerwallrentals.com",
      dynamicRoutes: ROUTES,
    }),
  ],
});
