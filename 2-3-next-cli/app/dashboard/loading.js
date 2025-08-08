/**
 * loading 不依赖 layout ，即便没有同级的 layout ，也可以出现 loading
 * 原理就是 React.Suspense 加载 children 时会抛出一个 promise ，
 * Suspense 会捕获这个 promise，追加一个 then 函数，then 函数中实现替换 fallback UI 。当数据加载完毕，promise 进入 resolve 状态，then 函数执行，于是更新替换 fallback UI。
 */

export default function DashboardLoading() {
  return <div>dashboard loading...</div>
}

