/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SEU_SERVICE_ID: process.env.NEXT_PUBLIC_SEU_SERVICE_ID,
  },
}

module.exports = nextConfig
