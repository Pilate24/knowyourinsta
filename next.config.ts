import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow Three.js and WebGL packages
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  turbopack: {},
};

export default nextConfig;
