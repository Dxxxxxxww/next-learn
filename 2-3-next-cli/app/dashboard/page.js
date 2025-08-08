async function getData() {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return {
    message: 'Hello, dashboard!',
  }
}

export default async function Page() {
  const { message } = await getData()
  return <h1>{message}</h1>
}

// 除了 async await 还可以使用 use
// /dashboard/about/page.js
// import { use } from 'react'

// async function getData() {
//   await new Promise((resolve) => setTimeout(resolve, 3000))
//   return {
//     message: 'Hello, About!',
//   }
// }

// export default function Page() {
//   const { message } = use(getData())
//   return <h1>{message}</h1>
// }

