'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function DashboardLayout({ children }) {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>dashboard nav</nav>
      <div>
        <Link href="/dashboard/about">About</Link>
        <br />
        <Link href="/dashboard/settings">Setting</Link>
      </div>
      <h3>dashboard layout count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        This is Button Increment
      </button>
      <div>
        <h1>----子级代码----</h1>
        {children}
      </div>
    </>
  )
}

