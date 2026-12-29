import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain HTML, CSS and JS in out/, which is what GitHub Pages serves.
  output: "export",
  // GitHub Pages serves a project from /REPOSITORY-NAME. The deploy sets this.
  basePath: process.env.PAGES_BASE_PATH || "",
  trailingSlash: true,
};

export default config;
