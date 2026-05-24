/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nanobanan.as",
      },
    ],
  },
};

export default nextConfig;
