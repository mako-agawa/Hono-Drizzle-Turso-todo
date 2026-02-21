'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import type { Todo } from '@/types/todo'
import TodoForm from '@/app/components/TodoForm'

export default function TodoEdit() {
  const { id } = useParams()
  const router = useRouter()
  const [todo, setTodo] = useState<Todo | null>(null)

  useEffect(() => {
    fetch(`/api/todos/${id}`)
      .then((res) => res.json())
      .then((data) => setTodo(data))
  }, [id])

  const handleUpdate = async (title: string, description: string) => {
    await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    })
    router.push(`/todos/${id}`)
  }

  if (!todo) return <p>Loading...</p>

  return (
    <TodoForm
      defaultTitle={todo.title}
      defaultDescription={todo.description}
      onSubmit={handleUpdate}
      submitLabel="更新"
    />
  )
}