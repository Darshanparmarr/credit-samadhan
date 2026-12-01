/**
 * Loan EMI calculation helpers.
 *
 * Kept free of any React / UI concerns so the maths can be reasoned about
 * (and reused) on its own.
 */

/**
 * Calculate EMI and related totals using the reducing-balance formula:
 *
 *   EMI = P * R * (1 + R)^N / ((1 + R)^N - 1)
 *
 * where
 *   P = principal loan amount
 *   R = monthly interest rate (annual rate / 12 / 100)
 *   N = tenure in months
 *
 * A zero interest rate is handled separately to avoid division by zero.
 *
 * @param {number} principal   Loan amount in rupees (> 0)
 * @param {number} annualRate  Annual interest rate in percent (>= 0)
 * @param {number} months      Tenure in months (positive whole number)
 * @returns {{ emi: number, totalPayment: number, totalInterest: number }}
 */
export function calculateEmi(principal, annualRate, months) {
  const P = Number(principal)
  const N = Number(months)
  const monthlyRate = Number(annualRate) / 12 / 100

  let emi
  if (monthlyRate === 0) {
    // No interest: simply split the principal across the tenure.
    emi = P / N
  } else {
    const factor = Math.pow(1 + monthlyRate, N)
    emi = (P * monthlyRate * factor) / (factor - 1)
  }

  const totalPayment = emi * N
  const totalInterest = totalPayment - P

  return {
    emi,
    totalPayment,
    totalInterest,
  }
}

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/**
 * Format a number as Indian Rupees using the Indian numbering system,
 * e.g. 1234567 -> "₹12,34,567".
 *
 * @param {number} value
 * @returns {string}
 */
export function formatCurrency(value) {
  if (!Number.isFinite(value)) return '₹0'
  return currencyFormatter.format(Math.round(value))
}
