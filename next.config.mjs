/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // pdfjs worker resolve
    config.resolve.alias.canvas = false;
    return config;
  },
};
export default nextConfig;
