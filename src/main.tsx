import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./design/roadmaps.js"; // the Kuna Learn family: <kr-roadmaps> and <kr-next-roadmap>
import "./design/world.js"; // the Kuna Learn design system: <kr-world>, <kr-guide>, <kr-recall>, <kr-lantern>
import { App } from "./App";
import { initTheme } from "./ui/bits";
import "./styles.css";
import "./design/lantern.css"; // last: the shared skin

initTheme();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
