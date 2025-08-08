import { NextRequest, NextResponse } from 'next/server'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'

/**
 * route.js 不能跟同级的 page.js 一起使用。
 *
 * next 会默认对一些请求开启缓存，比如说 get 请求中只简单的返回固定值，或者是只请求了接口但什么动态的对象都没有使用。
 *
 * 退出缓存
 *
 * - GET 请求使用 Request 对象
 * - 添加其他请求方法，比如 POST
 * - 使用像 cookies、headers 这样的动态函数  request.cookies.get('token')
 * - 路由段配置项手动声明为动态模式： 文件头增加这一行   export const dynamic = 'force-dynamic'
 *
 * 重新验证，也就是设置缓存时效
 *
 * - 使用路由段配置项：  文件头增加这一行   export const revalidate = 10
 *    这句代码的效果并不是设置服务器每 10s 会自动更新一次 /api/time。而是最少 10s 后才重新验证。0-10s 内都返回缓存，第 12s 请求，依然会返回缓存，但是这次请求会触发服务器重新验证，下一次请求就会返回最新的值。
 *
 * - 使用 fetch 的 next 选项： next: { revalidate: 5 } ， 更新规律同上
 *
 * const res = await fetch('https://api.thecatapi.com/v1/images/search', {
 *    next: { revalidate: 5 }, //  每 5 秒重新验证
 * })
 *
 * 编写接口的常见问题
 *
 * - 获取参数： 访问 /api/search?query=hello   request.nextUrl.searchParams.get('query')
 * - 处理 cookie: 1. request.cookies.get('token')  request.cookies.set(`token2`, 123) 这个 set 是设置 request cookie
 *               2. import { cookies } from 'next/headers'   cookies().get('token') 注意 cookies() 返回的实例是只读的，**但是实际上还是能设置 cookie，设置的是 response cookie。详情可以看其 ts 类型声明**
 *  这两种方法返回的对象其实是同一类型，只不过 cookies() 实例会包一层 readonly
 *               3. 还可以返回一个使用 Set-Cookie header 的 Response 实例：
 *                  return new Response('Hello, Next.js!', {status: 200,headers: { 'Set-Cookie': `token=${token}` }})
 *
 */

export async function GET(request: NextRequest) {
  const cooieStorage = await cookies()
  cooieStorage.set('token11', '1234567890') // 设置 cookie
  const token = cooieStorage.get('token11') // 获取 cookie
  console.log('token:', token?.value) // 打印 cookie 的值
  // 返回当前时间
  return NextResponse.json({
    date: new Date().toLocaleTimeString(),
    token,
    token2: request.cookies.get('token11'),
  })
}

// - 处理 headers: 1. request.headers
//                2. next/headers包提供的 headers 方法。 同样返回只读实例
export async function POST(request: NextRequest) {
  const headersList = new Headers(request.headers)
  const referer = headersList.get('referer')

  // 设置响应头
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { referer: referer! },
  })
}

// - 重定向
export async function GET2(request: NextRequest) {
  redirect('https://nextjs.org/')
}

// - 获取请求体
export async function POST2(request: NextRequest) {
  // 获取请求体 json 类型
  const res = await request.json()
  // formData 类型
  const res2 = await request.formData()
  return NextResponse.json({ res })
}

// 设置 cors
// app/api/route.ts
export async function GET3(request: NextRequest) {
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}

// 响应无 UI 内容
// 注：sitemap.xml、robots.txt、app icons 和 open graph images 这些特殊的文件，Next.js 都已经提供了内置支持
export async function GET4() {
  return new Response(`<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
 
<channel>
  <title>Next.js Documentation</title>
  <link>https://nextjs.org/docs</link>
  <description>The React Framework for the Web</description>
</channel>
 
</rss>`)
}

// 流 Streaming
// app/api/chat/route.js
// import OpenAI from 'openai'
// import { OpenAIStream, StreamingTextResponse } from 'ai'

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// })

// export const runtime = 'edge'

// export async function POST3(req: NextRequest) {
//   const { messages } = await req.json()
//   const response = await openai.chat.completions.create({
//     model: 'gpt-3.5-turbo',
//     stream: true,
//     messages,
//   })

//   const stream = OpenAIStream(response)

//   return new StreamingTextResponse(stream)
// }

// app/api/route.js
// https://developer.mozilla.org/docs/Web/API/ReadableStream#convert_async_iterator_to_stream
function iteratorToStream(iterator) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next()

      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
  })
}

function sleep(time: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}

const encoder = new TextEncoder()

async function* makeIterator() {
  yield encoder.encode('<p>One</p>')
  await sleep(200)
  yield encoder.encode('<p>Two</p>')
  await sleep(200)
  yield encoder.encode('<p>Three</p>')
}

export async function GET5() {
  const iterator = makeIterator()
  const stream = iteratorToStream(iterator)

  return new Response(stream)
}

