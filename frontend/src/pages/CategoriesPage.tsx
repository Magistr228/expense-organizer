import { CategorySummary } from '@my-app/ui-library'

interface Props { items: { category: string; amount: number }[]; month: string }

export function CategoriesPage({ items, month }: Props) {
  return (<section className="panel route-panel"><div className="route-heading"><div><p className="eyebrow">СТРУКТУРА РАСХОДОВ</p><h1>Категории</h1><p>Распределение трат за текущий месяц.</p></div></div><CategorySummary items={items} month={month} /></section>)
}
