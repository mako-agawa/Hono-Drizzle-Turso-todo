'use client'

import { useEffect, useState } from 'react'
import { Todo } from '@/types/todo'
import Link from 'next/link'

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    fetch('/api/todos')
      .then((res) => res.json())
      .then((data) => setTodos(data))
  }, [])

  

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-100 font-sans dark:bg-black">
      <h1 className="text-4xl font-semibold text-slate-600 mb-8">
        Next_Hono_project
      </h1>
      <div className='bg-amber-400 rounded-lg px-4 py-2 shadow-md mb-8'>
        <Link href='todos/new' className='font-bold'>Add Todo</Link>
      </div>
      <ul className="flex flex-col items-center justify-center">
        {todos.map((todo) => (
          <li key={todo.id}>
            <Link href={`/todos/${todo.id}`}>{todo.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
