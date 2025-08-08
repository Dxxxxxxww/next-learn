import { getTodos } from './action'
import Form from './form'

export default async function Page() {
  const todos = await getTodos()

  return <Form todos={todos} />
}
