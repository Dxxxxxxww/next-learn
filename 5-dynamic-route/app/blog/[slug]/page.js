/**
 * [slug] 编写动态路由时，参数会传到 params.slug 中， slug 就是我们写的动态路由文件夹名
 */

export default function BlogPage({ params }) {
  return (
    <div>
      <h1>Blog Page</h1>
      <p>Slug: {params.slug}</p>
    </div>
  )
}

