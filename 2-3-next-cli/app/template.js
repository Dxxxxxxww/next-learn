/**
 * template 模板也会层层传递嵌套，但是模板不会**维持状态**
 *
 * template模板会在导航的时候为每个子级创建一个新实例。这就意味着当用户在共享一个模板的路由间导航的时候（比如例子中的
 * app/(form)//about 和 app/(form)//settings 就共享 app/(form)/template.js这个模板），将挂载组件的新实例，DOM 元素会重新创建，所以状态不会保留。
 *
 * 某些情况下，模板会比布局更适合：
 * 1. 依赖于 useEffect 和 useState 的功能，比如记录页面访问数（维持状态就不会在路由切换时记录访问数了）、用户反馈表单（每次重新填写）等
 * 2. 更改框架的默认行为，举个例子，布局内的 Suspense 只会在布局加载的时候展示一次 fallback UI，当切换页面的时候不会展示。但是使用模板，fallback 会在每次路由切换的时候展示
 *
 * 注：关于模板的适用场景，可以参考
 * 《Next.js v14 的模板（template.js）到底有啥用？》(https://juejin.cn/post/7343569488744300553)，
 * 对这两种情况都做了举例说明
 */

export default function Template({ children }) {
  return (
    <div>
      <h2>app template</h2>
      {children}
    </div>
  )
}

