import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 80] },
  // Static story pages built in their own repos live under public/<name>/index.html.
  async rewrites() {
    return [{ source: "/lucy", destination: "/lucy/index.html" }];
  },
};

export default nextConfig;
