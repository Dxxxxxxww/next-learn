'use server'

/**
 * server action 中如果需要使用 cookie 或者重定向，
 * 可以导入 next 下的对应的包，来进行处理
 * import { cookies } from 'next/headers'
 * import { redirect } from 'next/navigation'
 */

import { revalidatePath } from 'next/cache'

const todos: string[] = ['Buy groceries', 'Walk the dog', 'Read a book']

export async function getTodos() {
  return todos
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function createTodo(prevState: any, formData: FormData) {
  await sleep(1000)
  const todo = formData.get('todo')
  if (typeof todo !== 'string' || !todo.trim()) {
    throw new Error('Todo cannot be empty')
  }
  todos.push(todo)
  revalidatePath('/optimistic')
  return {
    message: `add ${todo} success!`,
  }
}

