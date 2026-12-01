/**
 * Validate the raw (string) form inputs.
 *
 * Returns an object keyed by field name; a present key means that field has an
 * error. An empty object means every input is valid.
 *
 * @param {{ amount: string, rate: string, tenure: string }} values
 * @returns {{ amount?: string, rate?: string, tenure?: string }}
 */
export function validateInputs({ amount, rate, tenure }) {
  const errors = {}

  const amountNum = Number(amount)
  if (amount === '' || Number.isNaN(amountNum)) {
    errors.amount = 'Please enter a loan amount.'
  } else if (amountNum <= 0) {
    errors.amount = 'Loan amount must be greater than zero.'
  }

  const rateNum = Number(rate)
  if (rate === '' || Number.isNaN(rateNum)) {
    errors.rate = 'Please enter an interest rate.'
  } else if (rateNum < 0) {
    errors.rate = 'Interest rate cannot be negative.'
  }

  const tenureNum = Number(tenure)
  if (tenure === '' || Number.isNaN(tenureNum)) {
    errors.tenure = 'Please enter a loan tenure.'
  } else if (tenureNum <= 0) {
    errors.tenure = 'Tenure must be a positive number of months.'
  } else if (!Number.isInteger(tenureNum)) {
    errors.tenure = 'Tenure must be a whole number of months.'
  }

  return errors
}
