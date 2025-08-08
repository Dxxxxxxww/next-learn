'use server'

import { revalidatePath } from 'next/cache'

const todos: string[] = ['Buy groceries', 'Walk the dog', 'Read a book']

export async function getTodos() {
  return todos
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * 传递给 useFormState 的 Server Action 函数，第一个参数是 prevState
 *
 * Server Action 函数 注意点：
 *
 * 1. 获取数据
 *    - Server Action 函数 如果结合 form action 使用，参数为 formData
 *    - 如果结合 useActionState 使用，参数为 prevState, formData
 *    - 如果直接使用，参数则为传值
 * 2. Next.js 推荐基本的表单验证使用 HTML 元素自带的验证如 required、type="email"等。
 *    通常在开发中，我们会使用第三方库来进行校验，比如 zod  如下代码 zod 示例所示
 * 3. 重新验证数据
 *    Server Action 修改数据后，一定要注意重新验证数据，否则数据不会及时更新。
 *      revalidatePath
 *      revalidateTag  跟 fetch 捆绑
 * 4. 错误处理
 *    要么就在 Server Action 函数中通过 catch return 错误信息，
 *    要么就直接 throw 出去，又最近的 error.js 来展示
 */

export async function createTodo(prevState: any, formData: FormData) {
  await sleep(500)
  const todo = formData.get('todo')
  if (typeof todo !== 'string' || !todo.trim()) {
    throw new Error('Todo cannot be empty')
  }
  todos.push(todo)
  revalidatePath('/form2')
  return {
    message: `add ${todo} success!`,
  }
}

// **************** zod 示例 ******************
// 'use server'

// import { z } from 'zod'

// const schema = z.object({
//   email: z.string({
//     invalid_type_error: 'Invalid Email',
//   }),
// })

// export default async function createsUser(formData) {
//   const validatedFields = schema.safeParse({
//     email: formData.get('email'),
//   })

//   // Return early if the form data is invalid
//   if (!validatedFields.success) {
//     return {
//       errors: validatedFields.error.flatten().fieldErrors,
//     }
//   }

//   // Mutate data
// }

