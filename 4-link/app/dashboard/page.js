import Link from 'next/link'

export default function Page() {
  return (
    <h1>
      Hello, dashboard!
      <div>
        <Link href="/">back</Link>
      </div>
    </h1>
  )
}

