import type { Expense } from '@my-app/ui-library'

export function calculateMonthlyReport(expenses: Expense[], month: string) {
  const monthlyExpenses = expenses.filter((expense) => expense.date.startsWith(month))
  const total = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totals = Object.entries(monthlyExpenses.reduce<Record<string, number>>((result, expense) => {
    result[expense.category] = (result[expense.category] ?? 0) + expense.amount

    return result
  }, {})).sort((left, right) => right[1] - left[1])

  return { monthlyExpenses, total, totals }
}
