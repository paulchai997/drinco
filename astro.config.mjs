// Drinco International website - custom domain configuration.

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const site = "https://drincointernational.world";

export default defineConfig({
  site,
  base: "/",
  output: "static",
  compressHTML: true,

  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],

    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});