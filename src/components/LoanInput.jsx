import { AlertCircle } from 'lucide-react'

/**
 * A single labelled numeric input with an inline unit, optional helper text
 * and a validation message.
 */
export default function LoanInput({
  id,
  label,
  unit,
  value,
  onChange,
  error,
  min,
  step = 'any',
  placeholder,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div
        className={`flex items-center overflow-hidden rounded-xl border bg-white transition focus-within:ring-2 ${
          error
            ? 'border-red-300 focus-within:border-red-400 focus-within:ring-red-100'
            : 'border-slate-200 focus-within:border-emerald-400 focus-within:ring-emerald-100'
        }`}
      >
        {unit === '₹' && (
          <span className="pl-3.5 text-base text-slate-400">₹</span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-3.5 py-2.5 text-base text-slate-900 outline-none [appearance:textfield] placeholder:text-slate-400 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {unit && unit !== '₹' && (
          <span className="pr-3.5 text-sm text-slate-400">{unit}</span>
        )}
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
