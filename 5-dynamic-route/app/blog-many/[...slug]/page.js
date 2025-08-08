/**
 * [...slug] 编写多层级动态路由时，参数会传到 params.slug 中， slug 就是我们写的动态路由文件夹名
 * slug 为参数数组，值为匹配到的各层级路由。
 * e.g.
 * /blog/a/b  params === ['a', 'b']
 */

export default function BlogPage({ params }) {
  return (
    <div>
      <h1>Blog Many Page</h1>
      <p>Slug: {params.slug}</p>
    </div>
  )
}

