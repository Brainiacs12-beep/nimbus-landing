// Entry point: mounts the app and loads the global styles.
// Replace the whole contents of src/main.tsx with this file.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
// @ts-expect-error CSS imports are handled by the build tool.
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
