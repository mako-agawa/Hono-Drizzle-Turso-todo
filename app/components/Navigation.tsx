'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: 'Dashboard' },
  { href: '/articles', label: 'Articles' },
  { href: '/tags', label: 'Tags' },
  { href: '/settings', label: 'Settings' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <aside className="w-56 min-h-screen bg-zinc-900 text-white flex flex-col">
      <div className="p-4 border-b border-zinc-700">
        <h1 className="text-lg font-bold">Article Stock</h1>
      </div>
      <nav className="flex-1 p-2">
        {navItems.map((item) => {
          const isActive = item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-sm mb-1 transition-colors ${
                isActive
                  ? 'bg-zinc-700 text-white font-medium'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
