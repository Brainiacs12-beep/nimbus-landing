// Vite configuration for the Nimbus landing page.
// Opens Chrome automatically when you run "npm run dev".

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite reads BROWSER to choose which browser opens. Set it to "chrome" unless you already set it.
process.env.BROWSER = process.env.BROWSER || "chrome";

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
  },
});
