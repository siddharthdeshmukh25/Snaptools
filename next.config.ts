import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Keep Turbopack scoped to this project, even when it cannot infer the
    // workspace boundary from the surrounding folders.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
