"use client";

import type { ComponentProps } from "react";
import type { Application } from "@/lib/content";

export function QuoteLink({
  application,
  children,
  ...props
}: Omit<ComponentProps<"a">, "href" | "onClick"> & { application?: Application }) {
  return (
    <a
      {...props}
      href="#cotacao"
      onClick={() => {
        const select = document.getElementById("aplicacao");
        if (application && select instanceof HTMLSelectElement) select.value = application;
      }}
    >
      {children}
    </a>
  );
}
