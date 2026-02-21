'use client'

import { useState } from 'react'

type Props = {
  defaultTitle?: string
  defaultDescription?: string
  onSubmit: (title: string, description: string) => Promise<void>
  submitLabel: string
}

export default function TodoForm({
  defaultTitle = '',
  defaultDescription = '',
  onSubmit,
  submitLabel,
}: Props) {
  const [title, setTitle] = useState(defaultTitle)
  const [description, setDescription] = useState(defaultDescription)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await onSubmit(title, description)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col bg-zinc-100 min-h-screen items-center justify-center gap-4"
    >
      <div className="flex flex-col">
        <label htmlFor="title">title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded-sm px-2 py-1"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="description">description</label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border rounded-sm px-2 py-1"
        />
      </div>

      <button
        type="submit"
        className="bg-amber-500 px-4 py-2 rounded-md shadow-md"
      >
        {submitLabel}
      </button>
    </form>
  )
}