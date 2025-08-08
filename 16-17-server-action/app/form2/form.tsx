'use client'

import { useFormStatus, useFormState } from 'react-dom'
import { createTodo } from './action'
import { useActionState } from 'react'
import './form.css'

function SubmitButton() {
  const { pending } = useFormStatus()
  return <button type="submit">{pending ? 'pending' : 'Submit'}</button>
}

/**
 * useFormStatus 查看表单提交按钮的状态，当前表单是否正在提交
 *
 * useActionState （useFormState）  表单或按钮提交后的结果，获取提交结果
 *
 * useFormState 已被 useActionState 完全替代，两者除了名字和所属包不同，功能完全一致，只是多了一个 isPending 返回值。
 *
 * useActionState 基于任意 action（表单、按钮点击等）更新本地 state
 *
 * useFormState 仅用于 表单 场景
 *
 * 个人感觉，既然这些 api 只能在客户端组件使用，那还不如直接使用 useState 和 useEffect 来处理表单提交和状态更新。
 */

export default function SubmitForm() {
  const [state, formAction] = useActionState(createTodo, { message: '' })

  return (
    <form action={formAction}>
      <input type="text" name="todo" placeholder="Enter your todo" />
      <SubmitButton />
      {state.message && (
        // 这两个属性都是提供给盲人用户使用
        // 使用 aria-live 属性来通知屏幕阅读器
        // 这里的 sr-only 类是一个常见的样式类，用于隐藏元素但仍然让屏幕阅读器读取
        <p aria-live="polite" className="sr-only">
          {state.message}
        </p>
      )}
    </form>
  )
}

