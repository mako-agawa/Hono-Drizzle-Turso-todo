'use client'

import { useState } from 'react'

type Props = {
  interests: string[]
  onChange: (interests: string[]) => void
}

export default function InterestEditor({ interests, onChange }: Props) {
  const [input, setInput] = useState('')

  const addInterest = () => {
    const trimmed = input.trim()
    if (trimmed && !interests.includes(trimmed)) {
      onChange([...interests, trimmed])
      setInput('')
    }
  }

  const removeInterest = (interest: string) => {
    onChange(interests.filter((i) => i !== interest))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addInterest()
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add interest..."
          className="flex-1 border border-zinc-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={addInterest}
          className="bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {interests.map((interest) => (
          <span
            key={interest}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-zinc-100 text-zinc-700 border border-zinc-300"
          >
            {interest}
            <button
              type="button"
              onClick={() => removeInterest(interest)}
              className="text-zinc-400 hover:text-red-500"
            >
              x
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}
