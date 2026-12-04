import type { Profile } from '../models/expense'
import type { Expense } from '@my-app/ui-library'

const expenseKey = 'student-1-lab4-expenses'
const profileKey = 'student-1-lab4-profile'
const defaultProfile: Profile = { name: 'Александр', monthlyBudget: 30000 }

export function localDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function daysAgo(days: number): string {
  const date = new Date()

  date.setDate(date.getDate() - days)

  return localDate(date)
}

const initialExpenses: Expense[] = [
  { id: 'e1', date: daysAgo(1), category: 'Продукты', amount: 2450, comment: 'Закупка на неделю' },
  { id: 'e2', date: daysAgo(2), category: 'Транспорт', amount: 680, comment: 'Проездной' },
  { id: 'e3', date: daysAgo(4), category: 'Кафе', amount: 1250, comment: 'Обед с друзьями' },
  { id: 'e4', date: daysAgo(7), category: 'Продукты', amount: 1830, comment: 'Магазин у дома' },
  { id: 'e5', date: daysAgo(10), category: 'Подписки', amount: 499, comment: 'Музыка' },
  { id: 'e6', date: daysAgo(13), category: 'Транспорт', amount: 320, comment: 'Такси' },
  { id: 'e7', date: daysAgo(17), category: 'Дом', amount: 3200, comment: 'Лампочки и мелочи' },
]

export function loadExpenses(): Expense[] {
  try {
    const saved = localStorage.getItem(expenseKey)

    if (!saved) return initialExpenses
    const parsed: unknown = JSON.parse(saved)

    if (Array.isArray(parsed) && parsed.every((item) => typeof item.id === 'string' && typeof item.date === 'string' && typeof item.category === 'string' && typeof item.amount === 'number' && Number.isFinite(item.amount) && typeof item.comment === 'string')) return parsed as Expense[]
  } catch { /* Invalid browser data falls back to examples. */ }

  return initialExpenses
}

export function loadProfile(): Profile {
  try {
    const saved = localStorage.getItem(profileKey)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (parsed && typeof parsed === 'object' && 'name' in parsed && 'monthlyBudget' in parsed && typeof parsed.name === 'string' && typeof parsed.monthlyBudget === 'number' && Number.isFinite(parsed.monthlyBudget)) return { name: parsed.name, monthlyBudget: parsed.monthlyBudget }
    }
  } catch { /* Invalid browser data falls back to defaults. */ }

  return defaultProfile
}

export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(expenseKey, JSON.stringify(expenses))
}

export function saveStoredProfile(profile: Profile): void {
  localStorage.setItem(profileKey, JSON.stringify(profile))
}
