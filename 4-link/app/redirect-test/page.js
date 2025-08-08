import { redirect } from 'next/navigation'

export default function Page() {
  // 只能在服务端或React 服务器组件的同步流程中调用，不能放在 setTimeout 这样的客户端副作用里。
  // 放在 await 接口请求之后可以使用
  redirect('/')
  return (
    <div>
      <h1>hello redirect</h1>
    </div>
  )
}

