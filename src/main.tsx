import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { preloadMotion } from "./ui/motion";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "./styles/tokens.css";
import "./styles/global.css";

const container = document.getElementById("root");
if (!container) throw new Error("Root element not found");

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Load the milestone animation kit once the first screen is up; nothing waits on it.
if ("requestIdleCallback" in window) window.requestIdleCallback(() => void preloadMotion());
else setTimeout(() => void preloadMotion(), 300);
