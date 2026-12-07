import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
	output: "export",
	basePath: "/portfoliodemo",
	images: {
		unoptimized: true,
	},
};

export default nextConfig;
