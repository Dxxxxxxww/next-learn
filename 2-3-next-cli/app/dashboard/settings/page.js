'use client'
import React, { useEffect } from 'react'

// template 模板下的组件会因为模板特性，在路由跳转时而重新挂载
export default function Page() {
  useEffect(() => {
    console.log('---settings mounted')
  }, [])
  return <h1>Hello, settings!</h1>
}

