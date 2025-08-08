import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    console.log('2 next config redirects')

    return [
      {
        source: '/blog/yayu',
        destination: '/blog/yayu_redirects',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    console.log('4 next config rewrites')

    return {
      beforeFiles: [
        {
          source: '/blog/yayu',
          destination: '/blog/yayu_beforeFiles',
        },
      ],
      afterFiles: [
        {
          source: '/blog/yayu',
          destination: '/blog/yayu_afterFiles',
        },
      ],
      fallback: [
        {
          source: '/blog/yayu',
          destination: `/blog/yayu_fallback`,
        },
      ],
    }
  },

  // 中间件相关配置
  // 跳过尾部斜杠重定向
  // 开启后 www.a.b/about/ 不会重定向成 www.a.b/about
  // skipTrailingSlashRedirect: true,
  // 开启后，可以在 middleware 中获取路由原始地址
  // skipMiddlewareUrlNormalize: true
  experimental: {
    typedRoutes: true,
  },
}

export default nextConfig

