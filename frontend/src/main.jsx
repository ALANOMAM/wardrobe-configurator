import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { PrimeReactProvider } from "primereact/api";

import App from "./App.jsx";

// PrimeReact theme
import "primereact/resources/themes/saga-blue/theme.css";

// PrimeReact core CSS
import "primereact/resources/primereact.min.css";

// PrimeIcons
import "primeicons/primeicons.css";

// PrimeFlex
import "primeflex/primeflex.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PrimeReactProvider value={{ ripple: true }}>
        <App />
      </PrimeReactProvider>
    </BrowserRouter>
  </StrictMode>,
);
