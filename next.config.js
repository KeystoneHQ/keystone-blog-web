const cdnDomain = process.env.NEXT_PUBLIC_CDN_DOMAIN || 'keyst.one'

module.exports = {
  allowedDevOrigins: ['127.0.0.1'],
  transpilePackages: ['marked', 'marked-alert'],
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: cdnDomain,
        pathname: '**',
      },
    ],
  },
}
