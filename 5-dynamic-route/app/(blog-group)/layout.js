/**
 * 使用路由组，还可以为同一层级的 url 下 page 添加不同的 layout
 * 虽然 /about /settings 和 /checkout 在同一层级下，但是 由于 about 和 settings 在 (blog-group) 路由组中，
 * 可以继承到 (blog-group)/layout 和 app/layout
 * 而 /checkout 只能继承到 app/layout
 *
 * 通过路由组还可以实现多个根布局 layout（需要删除原来的 app/layout）。
 * 这个功能很实用，比如你将前台购买页面和后台管理页面都放在一个项目里，一个 C 端，一个 B 端，两个项目的布局肯定不一样，借助路由组，就可以轻松实现区分
 * 
 * 1.路由组的命名除了用于组织之外并无特殊意义。它们不会影响 URL 路径。
 * 2. 注意不要解析为相同的 URL 路径。举个例子，因为路由组不影响 URL 路径，所以 (marketing)/about/page.js和 (shop)/about/page.js都会解析为 /about，这会导致报错。
 * 3. 创建多个根布局的时候，因为删除了顶层的 app/layout.js文件，访问 /会报错，所以app/page.js需要定义在其中一个路由组中。
 * 4. 跨根布局导航会导致页面完全重新加载，就比如使用 app/(shop)/layout.js根布局的 /cart 跳转到使用 app/(marketing)/layout.js根布局的 /blog 会导致页面重新加载（full page load）。
 */

export default function RootLayout({ children }) {
  return (
    <div>
      <h1>app layout </h1>
      {children}
    </div>
  )
}

