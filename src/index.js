import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./style.css"; // Make sure style.css exists in the same /src folder

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
