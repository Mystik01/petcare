import withPayload from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.r2.cloudflarestorage.com',
      },
      {
        protocol: 'https',
        hostname: '**.cloudflare.com',
      },
      // Allow custom R2 domain if configured
      ...(process.env.S3_PUBLIC_URL
        ? [
            {
              protocol: 'https' as const,
              hostname: new URL(process.env.S3_PUBLIC_URL).hostname,
            },
          ]
        : []),
    ],
  },
}

export default withPayload(nextConfig)
