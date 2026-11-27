import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the same build works on GitHub Pages, a custom domain, or a preview.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
