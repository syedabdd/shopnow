/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com", // Pexels image CDN
      },
      {
        protocol: "https",
        hostname: "fakestoreapi.com", // Fake Store API images
      },
    ],
  },
};

export default nextConfig;
