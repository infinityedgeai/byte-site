/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  env: {
    WEB3FORMS_API_KEY: process.env.WEB3FORMS_API_KEY,
  },
};

export default nextConfig;
