/**
 * [[...slug]] 它与上一种的区别就在于，不带参数的路由也会被匹配（就比如 /blog)
 * slug 为参数数组，值为匹配到的各层级路由。
 *
 * e.g.
 * /blog/a/b  params === {slug: ['a', 'b']}
 * 当没有任何后续路由，只访问 /blog 时， params === {}
 *
 * 这种就是为了那种即便没有参数也需要访问同一页面的场景而设计的。
 * 如果是上面那两种，没有参数的页面就会不同。比如列表页和详情页。
 */

export default function BlogPage({ params }) {
  return (
    <div>
      <h1>Blog Option Page</h1>
      <p>Slug: {params.slug}</p>
    </div>
  )
}

