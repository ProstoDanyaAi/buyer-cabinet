import type { NextConfig } from "next"

const forGithubPages = process.env.GITHUB_PAGES === "true"

const nextConfig: NextConfig = {
  output: "export",
  basePath: forGithubPages ? "/buyer-cabinet" : "",
  assetPrefix: forGithubPages ? "/buyer-cabinet/" : undefined,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
