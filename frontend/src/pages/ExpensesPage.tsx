import { ExpensesTable } from '@my-app/ui-library'

import type { Expense } from '@my-app/ui-library'

interface Props { expenses: Expense[]; onAdd: () => void; onEdit: (expense: Expense) => void; onDelete: (expense: Expense) => void }

export function ExpensesPage({ expenses, onAdd, onEdit, onDelete }: Props) {
  return (<section className="panel route-panel"><div className="route-heading"><div><p className="eyebrow">ИСТОРИЯ ОПЕРАЦИЙ</p><h1>Расходы</h1><p>Фильтруйте, сортируйте и редактируйте свои записи.</p></div><button className="add-button" type="button" onClick={onAdd}>＋ Добавить расход</button></div><ExpensesTable expenses={expenses} onEdit={onEdit} onDelete={onDelete} /></section>)
}
