import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/home/',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/our-services',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/our-services/',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/gallery',
        destination: '/gallery-2/',
        statusCode: 301,
      },
      {
        source: '/gallery/',
        destination: '/gallery-2/',
        statusCode: 301,
      },
      {
        source: '/blog',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/blog/',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/2020/02/23/hello-world',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/2020/02/23/hello-world/',
        destination: '/',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
