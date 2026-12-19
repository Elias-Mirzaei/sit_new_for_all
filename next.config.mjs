/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export — produces ./out for Cloudflare Workers/Pages static hosting
  output: 'export',
  // Required for static hosting (no Next.js image optimization server)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
