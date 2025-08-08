'use client'
// app/global-error.js
/**
 * 同层目录下，文件结构为 layout --- template --- error ，所以 error 不能捕获到 layout 和 template 中的错误
 * 需要上层目录中去捕获，如果是顶层的 layout 和 template，则需要特殊的 global-error.js 文件来捕获
 * 当它触发的时候，它会替换掉根布局的内容。所以，global-error.js 中也要定义 <html> 和 <body> 标签。
 *
 * 注：global-error.js 用来处理根布局和根模板中的错误，app/error.js 建议还是要写的，用来处理子级中的 layout template 报错
 */
export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <h2>Something went wrong!</h2>
        <button onClick={() => reset()}>Try again</button>
      </body>
    </html>
  )
}

