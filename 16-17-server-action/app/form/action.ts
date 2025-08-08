'use server'

import { revalidatePath } from 'next/cache'

const todos: string[] = ['Buy groceries', 'Walk the dog', 'Read a book']

export async function getTodos() {
  return todos
}

/**
 * Server Actions 注意事项
 * 1. Server Actions 的参数和返回值都必须是可序列化的，简单的说，JSON.stringfiy 这个值不出错
 * 2. Server Actions 会继承使用的页面或者布局的运行时和路由段配置项，包括像 maxDuration 等字段
 */

export async function createTodo(todo: FormData) {
  const todoText = todo.get('todo') as string
  console.log('Creating todo:', todoText)
  if (!todoText || todoText.trim() === '') {
    throw new Error('Todo cannot be empty')
  }
  todos.push(todoText)
  revalidatePath('/form')
}

