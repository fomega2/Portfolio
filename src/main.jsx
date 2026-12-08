import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { PreferencesProvider } from "./context/Preferences";
import App from "./App";
import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  ...Object.entries({
    About: "about",
    Experience: "experience",
    Work: "work",
    Contact: "contact",
  }).map(([path, section]) => ({
    path: `/${path}`,
    element: <Navigate to={`/#${section}`} replace />,
  })),
  { path: "*", element: <Navigate to="/" replace /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <PreferencesProvider>
      <RouterProvider router={router} />
    </PreferencesProvider>
  </React.StrictMode>,
);
