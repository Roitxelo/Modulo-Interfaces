import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./bootstrap.min.css";
import App from "./App.jsx";
import "./estilos.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
