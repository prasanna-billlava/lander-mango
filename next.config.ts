import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain HTML, CSS and JS in out/. The page needs no server.
  output: "export",
  trailingSlash: true,
};

export default config;
