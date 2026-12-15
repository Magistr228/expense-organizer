import type { Dispatch, FormEvent, SetStateAction } from 'react'

import { categories } from '../models/categories'

import type { ExpenseDraft } from '../models/expense'
import type { Expense } from '@my-app/ui-library'

interface Props { expenseDraft: ExpenseDraft; editing: Expense | null; expenses: Expense[]; setExpenseDraft: Dispatch<SetStateAction<ExpenseDraft | null>>; saveExpense: (event: FormEvent<HTMLFormElement>) => void }

export function ExpenseForm({ expenseDraft, editing, expenses, setExpenseDraft, saveExpense }: Props) {
  return (<div className="modal-backdrop" role="presentation"><div className="modal" role="dialog" aria-modal="true" aria-labelledby="expense-dialog-title"><div className="modal__heading"><h2 id="expense-dialog-title">{editing ? 'Изменить расход' : 'Добавить расход'}</h2><button className="modal__close" type="button" onClick={() => setExpenseDraft(null)} aria-label="Закрыть">×</button></div><form onSubmit={saveExpense} className="modal__form"><label>Дата<input type="date" required value={expenseDraft.date} onChange={(event) => setExpenseDraft({ ...expenseDraft, date: event.target.value })} /></label><label>Категория<select value={expenseDraft.category} onChange={(event) => setExpenseDraft({ ...expenseDraft, category: event.target.value })}>{[...new Set([...categories, ...expenses.map((item) => item.category)])].map((item) => <option key={item} value={item}>{item}</option>)}</select></label><label>Сумма, ₽<input type="number" min="0.01" step="0.01" required value={expenseDraft.amount || ''} onChange={(event) => setExpenseDraft({ ...expenseDraft, amount: Number(event.target.value) })} /></label><label>Комментарий<input type="text" maxLength={120} value={expenseDraft.comment} onChange={(event) => setExpenseDraft({ ...expenseDraft, comment: event.target.value })} placeholder="Например, продукты на неделю" /></label><div className="modal__actions"><button className="button-secondary" type="button" onClick={() => setExpenseDraft(null)}>Отмена</button><button className="add-button" type="submit">Сохранить расход</button></div></form></div></div>)
}
