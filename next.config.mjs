/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/realagriproducts-web" : "";

const nextConfig = {
  output: isGithubPages ? "export" : "standalone",
  ...(isGithubPages
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
        trailingSlash: true,
        images: { unoptimized: true },
        env: {
          NEXT_PUBLIC_BASE_PATH: basePath,
          NEXT_PUBLIC_STATIC_PREVIEW: process.env.NEXT_PUBLIC_API_BASE_URL ? "false" : "true",
        },
      }
    : {}),
  eslint: {
    ignoreDuringBuilds: false,
  },
  ...(!isGithubPages
    ? {
        async rewrites() {
          const backend = process.env.BACKEND_INTERNAL_URL || "http://127.0.0.1:8080";
          return [
            {
              source: "/api/:path*",
              destination: `${backend}/api/:path*`,
            },
            {
              source: "/uploads/:path*",
              destination: `${backend}/uploads/:path*`,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
