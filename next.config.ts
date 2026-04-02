import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/php',
        destination: 'https://us-east4-dba-team-online.cloudfunctions.net/my-php-func',
      },
    ];
  },
};

export default nextConfig;