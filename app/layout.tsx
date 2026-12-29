import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/rozha-one";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "./globals.css";
import { site } from "../data/site";

export const metadata: Metadata = { title: site.name, description: site.description };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
