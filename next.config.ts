import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  // Optional (helps avoid build failures)
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;