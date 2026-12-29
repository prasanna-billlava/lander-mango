"use client";

import { useRef, type ReactNode } from "react";

// The phone menu. Closes itself once a link is chosen.
export function Menu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details className="menu" ref={ref}>
      <summary>Menu</summary>
      <nav aria-label="Main, phone" onClick={() => ref.current?.removeAttribute("open")}>{children}</nav>
    </details>
  );
}
