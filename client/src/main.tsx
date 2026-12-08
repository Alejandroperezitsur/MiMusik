import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT?.trim();
const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID?.trim();
if (endpoint && websiteId) {
  const script = document.createElement("script");
  script.src = endpoint.replace(/\/$/, "") + "/umami";
  script.dataset.websiteId = websiteId;
  script.defer = true;
  document.head.appendChild(script);
}

createRoot(document.getElementById("root")!).render(<App />);
