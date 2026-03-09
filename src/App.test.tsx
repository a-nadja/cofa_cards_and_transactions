import { render, screen } from "@testing-library/react";
import type { RenderOptions } from "@testing-library/react";
import { NuqsAdapter } from "nuqs/adapters/react";
import App from "./App";
import { createQueryClientWrapper } from "./test/testQueryClient";


const renderApp = (options?: Omit<RenderOptions, "wrapper">) => {
  return render(
    <NuqsAdapter>
      <App />
    </NuqsAdapter>,
    {
      wrapper: createQueryClientWrapper(),
      ...options,
    },
  );
};

test("should render the headline", () => {
  renderApp();

  const headline = screen.getByText(/Cards & Transactions/i);
  expect(headline).toBeInTheDocument();
});
