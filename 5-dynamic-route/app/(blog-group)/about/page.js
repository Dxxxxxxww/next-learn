/**
 * (blog-group) 使用路由组可以将路由按照逻辑来分组，() 中的内容不会被拼接到 url 中
 *
 *
 * 当多个页面复用一个 loading.jsx 效果的时候可以借助路由组来实现。
 */

export default function BlogPage({ params }) {
  return (
    <div>
      <h1>Blog Group About Page</h1>
    </div>
  )
}

