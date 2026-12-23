import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() { return { beforeFiles: [{ source: '/', destination: '/home.html' }], afterFiles: [], fallback: [] }; },
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
};

export default nextConfig;
