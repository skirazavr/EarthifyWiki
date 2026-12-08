import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/earthify.css";
import "./styles/grid.css";
import "./styles/preview.css";
import "./styles/recipe.css";
import "./styles/code.css";
import "./styles/notfound.css";
import { LanguageProvider } from "./i18n/LanguageContext";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
);
