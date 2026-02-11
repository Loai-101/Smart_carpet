export function Card({ children, className = '', glass = true, ...props }) {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5 ${
        glass ? 'glass-card border-sand-200/90' : 'bg-white border border-sand-200 shadow-md'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
