import type { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  rightElement?: ReactNode
}

function Input({ label, error, rightElement, className = '', ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <div className="relative">
        <input
          {...props}
          className={`w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:bg-white ${rightElement ? 'pr-12' : ''} ${className}`}
        />
        {rightElement ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
        ) : null}
      </div>
      {error ? <span className="text-xs font-semibold text-rose-600">{error}</span> : null}
    </label>
  )
}

export default Input
