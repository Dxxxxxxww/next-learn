'use client'
import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()
  return (
    <h1>
      Hello, useRouter!
      <div>
        {/* 点击事件也只能在客户端组件中使用 */}
        <button
          onClick={() => {
            router.push('/')
          }}
        >
          back
        </button>
      </div>
    </h1>
  )
}

