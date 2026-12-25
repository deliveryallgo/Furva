//@ts-check

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["@heroui/react", "@furva/ui-web", "@furva/utils", "@furva/constants"],
  },
  transpilePackages: ["@furva/ui-web", "@furva/constants", "@furva/types", "@furva/utils"],
};

module.exports = nextConfig;
