# Loan EMI Calculator

A clean, responsive loan EMI calculator built for a Credit Samadhaan frontend
assignment. Enter a loan amount, interest rate and tenure to instantly see your
monthly EMI, total interest and total payment, along with a visual breakdown of
principal vs. interest.

## Features

- **Live EMI calculation** — results update instantly as you change any input.
- **Three inputs** — loan amount (₹), annual interest rate (%) and tenure (months).
- **Input validation** — clear, inline messages for empty, zero, negative or
  non-integer values.
- **Zero-interest handling** — the principal is split evenly across the tenure
  without any division-by-zero issues.
- **Indian currency formatting** — all amounts use the `en-IN` locale and the
  Indian numbering system (e.g. ₹12,34,567).
- **Visual breakdown** — a lightweight, CSS-only bar showing the principal and
  interest split (no heavy charting library).
- **Responsive** — works comfortably on both mobile and desktop.

## Tech stack

- [React](https://react.dev/) (JavaScript / JSX)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) icons

## Getting started

Requires Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed URL (default http://localhost:5173)
```

### Other scripts

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## EMI formula

The calculator uses the standard reducing-balance EMI formula:

```
EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
```

Where:

- **P** = principal loan amount
- **R** = monthly interest rate = annual rate / 12 / 100
- **N** = loan tenure in months

When the interest rate is **0%**, the EMI is simply `P / N` (handled separately
to avoid division by zero).

Derived totals:

- **Total payment** = EMI × N
- **Total interest** = Total payment − P

## Project structure

```
src/
├── components/
│   ├── LoanInput.jsx      # Reusable labelled numeric input + validation message
│   ├── ResultsPanel.jsx   # EMI headline, totals and breakdown
│   └── BreakdownBar.jsx    # CSS-only principal vs. interest bar
├── utils/
│   ├── emi.js             # EMI maths + Indian currency formatting
│   └── validation.js      # Input validation rules
├── App.jsx                # State, wiring and layout
├── main.jsx               # React entry point
└── index.css              # Tailwind import + base styles
```
# credit-samadhan
