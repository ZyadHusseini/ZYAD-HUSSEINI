import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Same self-hosted faces as the main entry — without these the desktop page
// falls back to the system sans and looks like a different site.
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import Desktop from "./Desktop";
import "../index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Desktop />
  </StrictMode>,
);
