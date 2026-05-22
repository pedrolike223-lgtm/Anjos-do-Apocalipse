import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.tsx";

import "./styles/globals.css";
import "./styles/navbar.css";
import "./styles/home.css";
import "./styles/guild.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);