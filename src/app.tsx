import { Application } from "@nativescript/core";
import "./dom.js";
import * as React from "react";
import * as ReactDOM from "react-dom/client";
import App from "./appi";

Application.run({
  //@ts-ignore
  create: () => {
    Object.defineProperty(global, "__DEV__", { value: false });
    const root = document.createElement("flexboxlayout");
    //@ts-ignore
    document.activeElement = root;
    const container = ReactDOM.createRoot(root);
    container.render(<App />);
    return root;
  },
});
