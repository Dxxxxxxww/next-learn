import Link from 'next/link'

/**
 * notFound 只会在如下两种情况触发
 * 1. 路由不匹配
 * 2. 手动调用 notFound() 函数
 *
 * 当路由不匹配时会默认渲染 app/not-found
 * 如果是手动调用 notFound() 函数 则会执行路由层级中里当前调用处最近的 not-found
 *
 * 对应到实际开发，当我们请求一个用户的数据时或是请求一篇文章的数据时，如果该数据不存在，就可以直接丢出 notFound 函数，渲染自定义的 not-found.js 界面
 *
 * 面我们还会讲到“路由组”这个概念，当 app/not-found.js 和路由组一起使用的时候，可能会出现问题。具体参考 《Next.js v14 如何为多个根布局自定义不同的 404 页面？竟然还有些麻烦！欢迎探讨》
 */

export default function NotFound() {
  return (
    <div>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/">Return Home</Link>
    </div>
  )
}

