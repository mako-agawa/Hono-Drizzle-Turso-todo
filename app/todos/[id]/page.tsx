// app/todos/[id]/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import type { Todo } from '@/types/todo'
import Link from 'next/link'

export default function TodoDetail() {
  const { id } = useParams()
  const router = useRouter()
  const [todo, setTodo] = useState<Todo | null>(null)

  useEffect(() => {
    fetch(`/api/todos/${id}`)
      .then((res) => res.json())
      .then((data) => setTodo(data))
  }, [id])

  const handleDelete = async () => {
    if (!confirm('本当に削除しますか？')) return

    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    router.push('/')
  }

  if (!todo) return <p>Loading...</p>

  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <div className="bg-yellow-100 px-16 py-24 rounded-lg">
        <h1 className="text-2xl font-semibold mb-4">{todo.title}</h1>
        <p>{todo.description}</p>
      </div>

      <div className="flex gap-4 my-8">
        <div className="bg-green-400 px-4 py-2 rounded-md shadow-md">
          <Link href={`/todos/${id}/edit`}>Edit</Link>
        </div>
        <button
          onClick={handleDelete}
          className="bg-red-500 px-4 py-2 rounded-md shadow-md text-white"
        >
          Delete
        </button>
      </div>

      <div className="bg-gray-300 px-4 py-2 rounded-md shadow-md">
        <Link href="/">Back to</Link>
      </div>
    </div>
  )
}
