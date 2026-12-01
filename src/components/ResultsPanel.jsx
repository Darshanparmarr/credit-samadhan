import { formatCurrency } from '../utils/emi'
import BreakdownBar from './BreakdownBar'

/**
 * Results side of the calculator: the headline EMI figure, supporting totals
 * and the visual breakdown.
 */
export default function ResultsPanel({ principal, result, isValid }) {
  const { emi, totalInterest, totalPayment } = result

  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
      <div>
        <p className="text-sm font-medium text-slate-300">Monthly EMI</p>
        <p className="mt-1 text-4xl font-bold tracking-tight text-emerald-400 sm:text-5xl">
          {isValid ? formatCurrency(emi) : '—'}
        </p>
        <p className="mt-1 text-xs text-slate-400">per month</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-xs text-slate-400">Total interest</p>
          <p className="mt-1 text-lg font-semibold text-white">
            {isValid ? formatCurrency(totalInterest) : '—'}
          </p>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-xs text-slate-400">Total payment</p>
          <p className="mt-1 text-lg font-semibold text-white">
            {isValid ? formatCurrency(totalPayment) : '—'}
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-5 text-slate-900">
        {isValid ? (
          <BreakdownBar principal={principal} interest={totalInterest} />
        ) : (
          <p className="text-sm text-slate-500">
            Enter valid loan details to see your payment breakdown.
          </p>
        )}
      </div>
    </div>
  )
}
