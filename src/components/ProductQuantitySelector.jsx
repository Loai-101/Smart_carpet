import { Minus, Plus } from 'lucide-react'

export function ProductQuantitySelector({ value, min = 1, max = 10, onChange }) {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1)
  }
  const handleIncrement = () => {
    if (value < max) onChange(value + 1)
  }

  return (
    <div className="inline-flex items-center rounded-xl border border-sand-300 bg-white overflow-hidden">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        className="p-3 text-charcoal-600 hover:bg-sand-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-inset disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus className="w-5 h-5" />
      </button>
      <span
        className="w-12 text-center font-semibold text-charcoal-900 tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        className="p-3 text-charcoal-600 hover:bg-sand-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-inset disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Increase quantity"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  )
}
