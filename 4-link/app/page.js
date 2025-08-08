/**
 * next 中有4种路由方式：
 * 1. Link 组件: Next.js 的<Link>组件是一个拓展了原生 HTML <a> 标签的内置组件，用来实现预获取（prefetching） 和客户端路由导航。这是 Next.js 中路由导航的主要和推荐方式。
 * 2. useRouter hook 客户端组件
 * 3. redirect 函数 服务端组件
 * 4. 原生 history api
 *
 *
 * 路由跳转滚动行为：
 * App Router 的默认行为是滚动到新路由的顶部，或者在前进后退导航时维持之前的滚动距离。
 * 如果你想要禁用这个行为，你可以给 <Link> 组件传递一个 scroll={false}属性，或者在使用 router.push和 router.replace的时候，设置 scroll: false
 */

// 'use client'
import Link from 'next/link'
// import { usePathname } from 'next/navigation'

export default function Home() {
  // 只能在客户端组件中使用
  // const path = usePathname()
  // console.log('---path', path)

  // '/',
  const paths = ['/dashboard', '/use-router', '/redirect-test']

  return (
    <div>
      <h1>hello link</h1>
      <div>
        {paths.map((p) => (
          <div key={p}>
            <Link href={p}>to {p}</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

