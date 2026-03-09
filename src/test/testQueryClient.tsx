import { QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { createQueryClient } from "../queryClient";

type WrapperProps = PropsWithChildren;

export function createQueryClientWrapper() {
  const queryClient = createQueryClient();

  return ({ children }: WrapperProps) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
