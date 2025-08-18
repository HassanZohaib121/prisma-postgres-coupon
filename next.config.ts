import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // {
      //   hostname: "res.cloudinary.com",
      // },
      {
        hostname: "4mjjmwbrbawpsiqx.public.blob.vercel-storage.com",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
