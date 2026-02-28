type Props = {
  active: boolean
  onClick: () => void
  activeLabel: string
  inactiveLabel: string
  activeClass?: string
  inactiveClass?: string
}

export default function ToggleButton({
  active,
  onClick,
  activeLabel,
  inactiveLabel,
  activeClass = 'bg-green-500 text-white',
  inactiveClass = 'bg-zinc-200 text-zinc-600',
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
        active ? activeClass : inactiveClass
      }`}
    >
      {active ? activeLabel : inactiveLabel}
    </button>
  )
}
