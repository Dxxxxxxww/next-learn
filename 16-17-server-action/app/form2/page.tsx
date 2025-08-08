import { getTodos, createTodo } from './action'
import SubmitForm from './form'

export default async function Page() {
  const todos = await getTodos()
  return (
    <>
      <SubmitForm />
      <ul>
        {todos.map((todo, i: number) => (
          <li key={i}>{todo}</li>
        ))}
      </ul>
    </>
  )
}

