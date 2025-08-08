import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      hello dynamic route
      {[10, 20, 30].map((i) => (
        <Link href={`/photo/${i}`}>
          <div
            classNam="w-10 h-10"
            style={{ backgroundColor: `#${i * 30}${i * 30}${i * 30}` }}
          ></div>
        </Link>
      ))}
    </div>
  )
}

