'use client'

import { useRouter } from 'next/navigation'
import TodoForm from '@/app/components/TodoForm'

export default function TodoCreate() {
  const router = useRouter()

  const handleCreate = async (title: string, description: string) => {
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    })
    router.push('/')
  }

  return <TodoForm onSubmit={handleCreate} submitLabel="作成" />
}