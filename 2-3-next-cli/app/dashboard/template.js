'use client'

import { useState } from 'react'

export default function template({ children }) {
  const [count, setCount] = useState(0)
  return (
    <>
      <h1>Dashboard template count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        This is Button Increment
      </button>
      {children}
    </>
  )
}

