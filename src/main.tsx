import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "beercss";
import App from "./App.tsx";
import Welcome from "./components/Welcome.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Welcome />
    <App />
  </StrictMode>,
);
