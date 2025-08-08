'use client'

import { createTodo } from './action'

export default function Button() {
  return (
    <button
      onClick={() => {
        const form = new FormData()
        form.append('todo', Math.random().toString(36).substring(2, 15))
        createTodo(form)
      }}
    >
      Add
    </button>
  )
}

