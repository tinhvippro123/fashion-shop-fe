import type { NextConfig } from "next";

const DEFAULT_CLOUD_BACKEND = "https://p01--fashion-be--rnw29wxrwqn8.code.run";

function normalizeBackendOrigin(raw?: string): string {
  const cleaned = (raw || "")
    .trim()
    .replace(/^["']+|["']+$/g, "")
    .replace(/^https?:\/\/https?:\/\//i, "https://")
    .replace(/\s+/g, "")
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "");
  if (!cleaned) {
    return process.env.NODE_ENV === "production" ? DEFAULT_CLOUD_BACKEND : "";
  }
  const withProto = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  if (withProto.includes("fashion-be") && withProto.includes("code.run")) {
    return DEFAULT_CLOUD_BACKEND;
  }
  return withProto;
}

const backendOrigin = normalizeBackendOrigin(process.env.BACKEND_URL);

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async rewrites() {
    if (!backendOrigin) {
      return [];
    }
    return [
      {
        source: "/backend-api/:path*",
        destination: `${backendOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

