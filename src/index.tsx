import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react";
import "./index.css";
import App from "./App";
import { queryClient } from "./queryClient";

const ENABLE_MSW = true;

async function enableMocking(): Promise<void> {
  if (ENABLE_MSW === true) {
    const { worker } = await import("./mocks/browser");
    await worker.start({
      onUnhandledRequest: "error",
    });
  }
}

async function bootstrap(): Promise<void> {
  await enableMocking();

  const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
  root.render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <NuqsAdapter>
          <App />
        </NuqsAdapter>
      </QueryClientProvider>
    </React.StrictMode>,
  );
}

void bootstrap();