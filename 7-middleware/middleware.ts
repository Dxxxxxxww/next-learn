import { NextRequest, NextResponse } from 'next/server'

/**
 * 使用 Middleware 的时候还要注意一点，那就是目前 Middleware 只支持 Edge runtime，并不支持 Node.js runtime。这意味着写 Middleware 的时候，尽可能使用** Web API，避免使用 Node.js API**
 */

/**
 * middleware 配置方法1， matcher
 */

// export function middleware(request: NextRequest) {
//   return NextResponse.redirect(new URL('/', request.url))
// }

// export const config = {
//   // :path* 这样的用法感到奇怪，这个用法来自于 path-to-regexp 这个库，它的作用就是将 /user/:name这样的路径字符串转换为正则表达式。Next.js 背后用的正是 path-to-regexp 解析地址。作为一个有着十年历史的开源库，path-to-regexp 还被 express、react-router、vue-router 等多个知名库引用。 可以理解为**正则匹配**
//   // 注：实际测试的时候，/about/:path 并不能匹配 /about/xxx，只能匹配 /about，如果要匹配 /about/xxx，需要写成 /about/:path/
//   // 如果要使用正则语法，则可以写在圆括号中。比如/about/(.*) 等同于 /about/:path*，比如 /(about|settings) 匹配 /about 和 /settings
//   // 注2：路径必须以 /开头。matcher 的值必须是常量，这样可以在构建的时候被静态分析。使用变量之类的动态值会被忽略。
//   matcher: '/about/:path*', // ['/about/:path*', '/dashboard/:path*'],
// }

// matcher 还可以判断参数，cookie，header
// export const config = {
//   matcher: [
//     {
//       source: '/api/*',
//       has: [
//         { type: 'header', key: 'Authorization', value: 'Bearer Token' },
//         { type: 'query', key: 'userId', value: '123' },
//       ],
//       missing: [{ type: 'cookie', key: 'session', value: 'active' }],
//     },
//   ],
// }

/**
 * middleware 配置方法2，if 条件语句
 */

// export function middleware2(request: NextRequest) {
//   if (request.nextUrl.pathname.startsWith('/about')) {
//     return NextResponse.rewrite(new URL('/about-2', request.url))
//   }

//   if (request.nextUrl.pathname.startsWith('/dashboard')) {
//     return NextResponse.rewrite(new URL('/dashboard/user', request.url))
//   }
// }

/**
 * middleware 中处理 cookies 的方式同 route.js
 * 但是一定要记住 import { cookies } from 'next/headers' cookies() 产生的实例的 set 方法，设置的是 response cookie
 */

// export function middleware3(request: NextRequest) {
//   // 实际业务逻辑处理前
//   // 假设传入的请求 header 里 "Cookie:nextjs=fast"
//   let cookie = request.cookies.get('nextjs')
//   console.log(cookie) // => { name: 'nextjs', value: 'fast', Path: '/' }
//   const allCookies = request.cookies.getAll()
//   console.log(allCookies) // => [{ name: 'nextjs', value: 'fast' }]

//   request.cookies.has('nextjs') // => true
//   request.cookies.delete('nextjs')
//   request.cookies.has('nextjs') // => false

//   // 调用 next 进入下一个中间件或者是业务逻辑流程
//   const response = NextResponse.next()
//   // 实际业务逻辑处理后
//   // 设置 cookies
//   response.cookies.set('vercel', 'fast')
//   response.cookies.set({
//     name: 'vercel',
//     value: 'fast',
//     path: '/',
//   })
//   cookie = response.cookies.get('vercel')
//   console.log(cookie) // => { name: 'vercel', value: 'fast', Path: '/' }

//   // 响应 header 为 `Set-Cookie:vercel=fast;path=/test`
//   return response
// }

/**
 * middleware 中处理 header 的方式同 route.js
 */

// export function middleware4(request: NextRequest) {
//   //  clone 请求标头
//   const requestHeaders = new Headers(request.headers)
//   requestHeaders.set('x-hello-from-middleware1', 'hello')

//   // 你也可以在 NextResponse.rewrite 中设置请求标头
//   // 这个例子比较特殊的地方在于调用 NextResponse.next 的时候传入了一个对象用于转发 headers，
//   // 根据 NextResponse（https://nextjs.org/docs/app/api-reference/functions/next-response） 的官方文档，目前也就这一种用法。
//   const response = NextResponse.next({
//     request: {
//       // 设置新请求标头
//       headers: requestHeaders,
//     },
//   })

//   // 设置新响应标头 `x-hello-from-middleware2`
//   response.headers.set('x-hello-from-middleware2', 'hello')
//   return response
// }

/**
 * CORS 处理
 */

// const allowedOrigins = ['https://acme.com', 'https://my-app.org']

// const corsOptions = {
//   'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//   'Access-Control-Allow-Headers': 'Content-Type, Authorization',
// }

// export function middleware5(request: NextRequest) {
//   // Check the origin from the request
//   const origin = request.headers.get('origin') ?? ''
//   const isAllowedOrigin = allowedOrigins.includes(origin)

//   // Handle preflighted requests
//   const isPreflight = request.method === 'OPTIONS'

//   if (isPreflight) {
//     const preflightHeaders = {
//       ...(isAllowedOrigin && { 'Access-Control-Allow-Origin': origin }),
//       ...corsOptions,
//     }
//     return NextResponse.json({}, { headers: preflightHeaders })
//   }

//   // Handle simple requests
//   const response = NextResponse.next()

//   if (isAllowedOrigin) {
//     response.headers.set('Access-Control-Allow-Origin', origin)
//   }

//   Object.entries(corsOptions).forEach(([key, value]) => {
//     response.headers.set(key, value)
//   })

//   return response
// }

// export const config = {
//   matcher: '/api/:path*',
// }

/**
 * 中间件直接响应
 */

// import { isAuthenticated } from '@lib/auth'

// export const config6 = {
//   matcher: '/api/:function*',
// }

// export function middleware6(request: NextRequest) {
//   // 鉴权判断
//   if (!isAuthenticated(request)) {
//     // 返回错误信息
//     return new NextResponse(
//       JSON.stringify({ success: false, message: 'authentication failed' }),
//       { status: 401, headers: { 'content-type': 'application/json' } }
//     )
//   }
// }

/**
 * 路由执行顺序：
 *
 * 1. headers（next.config.js）
 * 2. redirects（next.config.js）
 * 3. 中间件 (rewrites, redirects 等)
 * 4. beforeFiles (next.config.js中的rewrites)
 * 5. 基于文件系统的路由 (public/, _next/static/, pages/, app/ 等)
 * 6. afterFiles (next.config.js中的rewrites)
 * 7. 动态路由 (/blog/[slug])
 * 8. fallback中的 (next.config.js中的rewrites)
 *
 * 注： beforeFiles 顾名思义，在基于文件系统的路由之前，afterFiles顾名思义，在基于文件系统的路由之后，fallback顾名思义，垫底执行。
 */

// export function middleware(request: NextRequest) {
//   console.log('3 middle /blog/yayu_middleware', request.url)
//   return NextResponse.redirect(new URL('/blog/yayu_middleware', request.url))
// }

// export const config = {
//   matcher: '/blog/yayu',
// }

/**
 * 所有路由增加尾部斜杠
 * 可以配合 config 中 skipTrailingSlashRedirect 的配置使用
 */

// const legacyPrefixes = ['/docs', '/blog']

// export default async function middleware(req: NextRequest) {
//   const { pathname } = req.nextUrl

//   if (legacyPrefixes.some((prefix) => pathname.startsWith(prefix))) {
//     return NextResponse.next()
//   }

//   // 应用尾部斜杠
//   if (
//     !pathname.endsWith('/') &&
//     !pathname.match(/((?!\.well-known(?:\/.*)?)(?:[^/]+\/)*[^/]+\.\w+)/)
//   ) {
//     req.nextUrl.pathname += '/'
//     return NextResponse.redirect(req.nextUrl)
//   }
// }

/**
 * 开启 skipMiddlewareUrlNormalize 后 pathname 可以获取原始路径，常用于国际化场景中。 /zh/about  /en/about
 */

// export default async function middleware(req: NextRequest) {
//   const { pathname } = req.nextUrl

//   // GET /_next/data/build-id/hello.json

//   console.log(pathname)
//   // 如果设置为 true，值为：/_next/data/build-id/hello.json
//   // 如果没有配置，值为： /hello
// }

/**
 * 复杂中间件代码维护方式
 *
 */

// 2+

// import { NextResponse } from 'next/server'

// function chain(functions, index = 0) {
//   const current = functions[index];
//   if (current) {
//     const next = chain(functions, index + 1);
//     return current(next);
//   }
//   return () => NextResponse.next();
// }

// function withMiddleware1(middleware) {
//   return async (request) => {
//     console.log('middleware1 ' + request.url)
//     return middleware(request)
//   }
// }

// function withMiddleware2(middleware) {
//   return async (request) => {
//     console.log('middleware2 ' + request.url)
//     return middleware(request)
//   }
// }

// export default chain([withMiddleware1, withMiddleware2])

// export const config = {
//   matcher: '/api/:path*',
// }

// 2

// import { NextResponse } from 'next/server'

// function withMiddleware1(middleware) {
//   return async (request) => {
//     console.log('middleware1 ' + request.url)
//     return middleware(request)
//   }
// }

// function withMiddleware2(middleware) {
//   return async (request) => {
//     console.log('middleware2 ' + request.url)
//     return middleware(request)
//   }
// }

// async function middleware(request) {
//   console.log('middleware ' + request.url)
//   return NextResponse.next()
// }

// export default withMiddleware2(withMiddleware1(middleware))

// export const config = {
//   matcher: '/api/:path*',
// }

// 1

// import { NextResponse } from 'next/server'

// async function middleware1(request) {
//   console.log(request.url)
//   return NextResponse.next()
// }

// async function middleware2(request) {
//   console.log(request.url)
//   return NextResponse.next()
// }

// export async function middleware(request) {
//   await middleware1(request)
//   await middleware2(request)
// }

// export const config = {
//   matcher: '/api/:path*',
// }

