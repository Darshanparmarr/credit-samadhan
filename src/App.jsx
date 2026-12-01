import { useMemo, useState } from 'react'
import { Landmark } from 'lucide-react'
import LoanInput from './components/LoanInput'
import ResultsPanel from './components/ResultsPanel'
import { calculateEmi } from './utils/emi'
import { validateInputs } from './utils/validation'

// Sensible defaults so a result is visible immediately on load.
const DEFAULTS = {
  amount: '1000000',
  rate: '9.5',
  tenure: '120',
}

export default function App() {
  const [amount, setAmount] = useState(DEFAULTS.amount)
  const [rate, setRate] = useState(DEFAULTS.rate)
  const [tenure, setTenure] = useState(DEFAULTS.tenure)

  const errors = useMemo(
    () => validateInputs({ amount, rate, tenure }),
    [amount, rate, tenure],
  )
  const isValid = Object.keys(errors).length === 0

  const principal = Number(amount)
  const result = useMemo(() => {
    if (!isValid) {
      return { emi: 0, totalInterest: 0, totalPayment: 0 }
    }
    return calculateEmi(principal, Number(rate), Number(tenure))
  }, [isValid, principal, rate, tenure])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col px-4 py-10 sm:px-6 sm:py-16">
        <header className="mb-8 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Landmark className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
              Credit Samadhaan
            </p>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Loan EMI Calculator
            </h1>
          </div>
        </header>

        <main className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2">
          {/* Inputs */}
          <section className="flex flex-col gap-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Loan details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Adjust the values below to estimate your monthly repayment.
              </p>
            </div>

            <LoanInput
              id="loan-amount"
              label="Loan amount"
              unit="₹"
              value={amount}
              onChange={setAmount}
              error={errors.amount}
              min={0}
              step={1000}
              placeholder="e.g. 10,00,000"
            />

            <LoanInput
              id="interest-rate"
              label="Annual interest rate"
              unit="% p.a."
              value={rate}
              onChange={setRate}
              error={errors.rate}
              min={0}
              step={0.1}
              placeholder="e.g. 9.5"
            />

            <LoanInput
              id="loan-tenure"
              label="Loan tenure"
              unit="months"
              value={tenure}
              onChange={setTenure}
              error={errors.tenure}
              min={1}
              step={1}
              placeholder="e.g. 120"
            />

            <p className="text-xs text-slate-400">
              EMI is calculated on a reducing-balance basis. Figures are
              indicative and exclude processing fees or other charges.
            </p>
          </section>

          {/* Results */}
          <ResultsPanel
            principal={principal}
            result={result}
            isValid={isValid}
          />
        </main>

        <footer className="mt-6 text-center text-xs text-slate-400">
          Built for Credit Samadhaan · EMI estimates only
        </footer>
      </div>
    </div>
  )
}
