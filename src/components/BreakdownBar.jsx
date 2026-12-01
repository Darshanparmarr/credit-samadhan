import { formatCurrency } from '../utils/emi'

/**
 * Lightweight, CSS-only split bar showing how the total payment divides
 * between principal and interest.
 */
export default function BreakdownBar({ principal, interest }) {
  const total = principal + interest
  const principalPct = total > 0 ? (principal / total) * 100 : 100
  const interestPct = 100 - principalPct

  const legend = [
    {
      label: 'Principal',
      value: principal,
      pct: principalPct,
      swatch: 'bg-emerald-500',
    },
    {
      label: 'Interest',
      value: interest,
      pct: interestPct,
      swatch: 'bg-emerald-200',
    },
  ]

  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-slate-700">
        Payment breakdown
      </h3>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${principalPct}%` }}
        />
        <div
          className="h-full bg-emerald-200 transition-all duration-300"
          style={{ width: `${interestPct}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {legend.map((item) => (
          <div key={item.label} className="flex items-start gap-2">
            <span
              className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${item.swatch}`}
            />
            <div>
              <p className="text-xs text-slate-500">
                {item.label} · {item.pct.toFixed(1)}%
              </p>
              <p className="text-sm font-semibold text-slate-800">
                {formatCurrency(item.value)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
