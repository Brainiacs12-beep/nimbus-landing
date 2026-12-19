// Vite configuration.
// Replace the whole contents of vite.config.ts in the project root with this file.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Open the site in the browser as soon as the dev server starts.
    open: true,
  },
});
