/** @type {import('next').NextConfig} */
const nextConfig = {
  // ... other configurations ...
  env: {
    DATABASE_URL: process.env.DATABASE_URL,
    NEXT_PUBLIC_ONDEMAND_API_KEY: process.env.NEXT_PUBLIC_ONDEMAND_API_KEY,
    NEXT_PUBLIC_GEMINI_API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY
  },
}

module.exports = nextConfig
