import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://deutsch-uebungen.example",
  vite: {
    plugins: [tailwindcss()],
  },
});
