import { redirect } from 'next/navigation'

export default function Page() {
  console.log('blog/[id]/page redirect /blog/yayu_slug')
  redirect('/blog/yayu_slug')
}

