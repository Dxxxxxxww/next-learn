import { redirect } from 'next/navigation'

export default function Page() {
  console.log('blog/page redirect  /blog/yayu_page')
  redirect('/blog/yayu_page')
}

