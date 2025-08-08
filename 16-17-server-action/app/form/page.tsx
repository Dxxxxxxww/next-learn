import { getTodos, createTodo } from './action'
import Button from './button'

export default async function Page() {
  const todos = await getTodos()
  return (
    <>
      {/*  action={createTodo} */}
      <form>
        <input type="text" name="todo" placeholder="Enter your todo" />
        <button type="submit">Submit</button>
      </form>
      <Button />
      <ul>
        {todos.map((todo, i: number) => (
          <li key={i}>{todo}</li>
        ))}
      </ul>
    </>
  )
}

