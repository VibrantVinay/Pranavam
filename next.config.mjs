/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'www.keralatourism.org', pathname: '/images/picture/large/**' }],
  },
};
export default nextConfig;
