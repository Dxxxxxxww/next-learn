/**
 * @xxx 是平行路由，平行路由类似 vue 的插槽，会跟 children 一样，在父级 layout 的 pramas 参数中，可以用来同时渲染
 * 例如这个 @analysis 和 @term 就可以在 app/layout 中跟 children 一起使用
 *
 * 与路由组相同 @xxx 不会出现在 url 中
 *
 * 还可以扩充用法，当我们在一个 url 下使用平行路由展示两个页面，这两个页面还可以单独渲染自己的 error  loading 等页面，甚至是子级页面写法。
 *
 * 注：如果是子页面写法，@analysis/a/page 和 @analysis/b/page ，
 * 如果路由跳转到 /a 时， @analysis/a/page 会替换掉 @analysis/page
 *
 * 当定义多个平行路由，且每个平行路由下定义的子路由有缺失，或者没定义 default.js 时，平行路由在跳转到子页面后，手动刷新页面，就会出现 not found 错误。具体看 https://juejin.cn/book/7307859898316881957/section/7308693561648611379#heading-13··
 *
 * 注意：使用平行路由的时候，热加载有可能会出现错误。如果出现了让你匪夷所思的情况，重新运行 npm run dev 或者构建生产版本查看效果
 */

export default function Page({ params }) {
  return (
    <div>
      <h1>analysis Page</h1>
    </div>
  )
}

