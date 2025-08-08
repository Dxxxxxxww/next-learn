/**
 * 原理就是 React 的 ErrorBoundary，简单来说，就是给 page.js 和 children 包了一层 ErrorBoundary
 *
 * 同层目录下，文件结构为 layout --- template --- error ，所以 error 不能捕获到 layout 和 template 中的错误
 * 需要上层目录中去捕获，如果是顶层的 layout 和 template，则需要特殊的 global-error.js 文件来捕获
 */

'use client'

export default function Error({ error, reset }) {
  useEffect(() => {
    console.log('---something wrong')
  }, [error])

  return (
    <div>
      <h1> Something wrong!</h1>
      <button onClick={() => reset()}>retry</button>
    </div>
  )
}

