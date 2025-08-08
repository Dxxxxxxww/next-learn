'use client'

import { useActionState, useOptimistic } from 'react'
import { createTodo } from './action'

export default function Form({ todos }: { todos: string[] }) {
  const [state, sendFormAction] = useActionState(createTodo, { message: '' })

  // 乐观更新用法
  // 更多细节可以看 https://juejin.cn/post/7347957960884355113
  const [optimistiToDos, addOptimisticTodo] = useOptimistic(
    todos.map((i: string) => ({
      text: i,
      sending: false,
    })),
    (state: Array<{ text: string; sending?: boolean }>, newTodo: string) => [
      ...state,
      {
        text: newTodo,
        sending: true,
      },
    ]
  )

  const formAction = async (formData: FormData) => {
    addOptimisticTodo(formData.get('todo') as string)
    await sendFormAction(formData)
  }

  return (
    <>
      <form action={formAction}>
        <input type="text" name="todo" placeholder="Enter your todo" />
        <button type="submit">Submit</button>
      </form>
      {state.message && <p>{state.message}</p>}
      <ul>
        {optimistiToDos.map((todo, index) => (
          <li key={index}>
            {todo.text}
            {todo.sending && <small>(sending...)</small>}
          </li>
        ))}
      </ul>
    </>
  )
}

