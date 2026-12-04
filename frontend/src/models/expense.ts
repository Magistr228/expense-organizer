import type { Expense } from '@my-app/ui-library'

export type Profile = { name: string; monthlyBudget: number }
export type ExpenseDraft = Omit<Expense, 'id'>
