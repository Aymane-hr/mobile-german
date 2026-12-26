import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // TODO: Replace this example URL with the production domain before launch.
  site: "https://deutsch-uebungen.example",
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return pathname !== "/404" && pathname !== "/404/";
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
