import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { CategorySummary } from '@my-app/ui-library'

import { ExpenseForm } from './components/ExpenseForm'
import { ProfileForm } from './components/ProfileForm'
import { daysAgo, loadExpenses, loadProfile, localDate, saveExpenses, saveStoredProfile } from './data/storage'
import { categories } from './models/categories'
import { CategoriesPage } from './pages/CategoriesPage'
import { ExpensesPage } from './pages/ExpensesPage'
import { MonthlyReport } from './pages/MonthlyReport'
import { ProfilePage } from './pages/ProfilePage'

import type { ExpenseDraft, Profile } from './models/expense'
import type { Expense } from '@my-app/ui-library'

import './App.css'
import './Forms.css'
import '@my-app/ui-library/style.css'

type Period = 'week' | 'month' | 'all'
type Route = '/' | '/expenses' | '/categories' | '/reports' | '/profile'

const routes: Route[] = ['/', '/expenses', '/categories', '/reports', '/profile']

function currentRoute(): Route | 'missing' {
  return routes.find((route) => route === window.location.pathname) ?? 'missing'
}

function App() {
  const [route, setRoute] = useState<Route | 'missing'>(currentRoute)
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses)
  const [profile, setProfile] = useState<Profile>(loadProfile)
  const [period, setPeriod] = useState<Period>('month')
  const [editing, setEditing] = useState<Expense | null>(null)
  const [expenseDraft, setExpenseDraft] = useState<ExpenseDraft | null>(null)
  const [profileDraft, setProfileDraft] = useState<Profile | null>(null)
  const [deleting, setDeleting] = useState<Expense | null>(null)

  useEffect(() => { saveExpenses(expenses) }, [expenses])
  useEffect(() => { saveStoredProfile(profile) }, [profile])
  useEffect(() => {
    const onPopState = () => setRoute(currentRoute())

    window.addEventListener('popstate', onPopState)

    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, destination: Route) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.history.pushState(null, '', destination)
    setRoute(destination)
  }

  const now = new Date()
  const today = localDate(now)
  const month = today.slice(0, 7)
  const monthLabel = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(now)
  const monthExpenses = expenses.filter((expense) => expense.date.startsWith(month))
  const periodStart = period === 'week' ? daysAgo(6) : period === 'month' ? `${month}-01` : undefined
  const periodEnd = period === 'all' ? undefined : today
  const periodExpenses = expenses.filter((expense) => (!periodStart || expense.date >= periodStart) && (!periodEnd || expense.date <= periodEnd))
  const periodTotal = periodExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const monthTotal = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const categoryTotals = Object.values(monthExpenses.reduce<Record<string, { category: string; amount: number }>>((totals, expense) => {
    const current = totals[expense.category] ?? { category: expense.category, amount: 0 }

    totals[expense.category] = { ...current, amount: current.amount + expense.amount }

    return totals
  }, {})).sort((left, right) => right.amount - left.amount)

  const openAdd = () => {
    setEditing(null)
    setExpenseDraft({ date: today, category: categories[0], amount: 0, comment: '' })
  }
  const openEdit = (expense: Expense) => {
    setEditing(expense)
    setExpenseDraft({ date: expense.date, category: expense.category, amount: expense.amount, comment: expense.comment })
  }
  const saveExpense = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!expenseDraft || !expenseDraft.date || !expenseDraft.category || !Number.isFinite(expenseDraft.amount) || expenseDraft.amount <= 0) return
    if (editing) setExpenses((items) => items.map((item) => item.id === editing.id ? { ...expenseDraft, id: item.id } : item))
    else setExpenses((items) => [{ ...expenseDraft, id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}` }, ...items])
    setExpenseDraft(null)
    setEditing(null)
  }
  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profileDraft || !profileDraft.name.trim() || !Number.isFinite(profileDraft.monthlyBudget) || profileDraft.monthlyBudget < 0) return
    setProfile({ name: profileDraft.name.trim(), monthlyBudget: profileDraft.monthlyBudget })
    setProfileDraft(null)
  }
  const deleteExpense = () => {
    if (!deleting) return
    setExpenses((items) => items.filter((item) => item.id !== deleting.id))
    setDeleting(null)
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <a className="brand" href="/" onClick={(event) => navigate(event, '/')}><span className="brand__mark">₽</span><span>Кошелёк<small>личные финансы</small></span></a>
        <p className="sidebar__label">РАБОЧЕЕ ПРОСТРАНСТВО</p>
        {([['/', '▦', 'Обзор'], ['/expenses', '▤', 'Расходы'], ['/categories', '◫', 'Категории'], ['/reports', '▥', 'Отчёты'], ['/profile', '⚙', 'Профиль']] as const).map(([path, icon, label]) => (
          <a key={path} className={`sidebar__link${route === path ? ' sidebar__link--active' : ''}`} href={path} onClick={(event) => navigate(event, path)}><span>{icon}</span> {label}</a>
        ))}
        <button className="sidebar__bottom" type="button" onClick={() => setProfileDraft({ ...profile })} aria-label="Настроить профиль"><span className="avatar">{profile.name[0]?.toUpperCase()}</span><span>{profile.name}<small>Настроить профиль</small></span><span className="sidebar__dots">···</span></button>
      </aside>
      <main className="main-content" id="overview">
        <header className="topbar"><span>Мои финансы <span className="breadcrumb">/ {{ '/': 'Обзор', '/expenses': 'Расходы', '/categories': 'Категории', '/reports': 'Отчёты', '/profile': 'Профиль', missing: 'Страница не найдена' }[route]}</span></span><button className="topbar__profile" type="button" onClick={() => setProfileDraft({ ...profile })}>⚙ Настроить профиль</button><span className="topbar__date">● &nbsp; {monthLabel}</span></header>
        {route === '/' && <>
          <div className="page-heading"><div><p className="eyebrow">ВАШИ ЛИЧНЫЕ ФИНАНСЫ</p><h1>Добрый день, {profile.name} <span>✦</span></h1><p>Вот как выглядят ваши расходы за этот месяц.</p></div><button className="add-button" type="button" onClick={openAdd}>＋ Добавить расход</button></div>
          <section className="stat-grid" aria-label="Статистика расходов">
            <article className="stat-card"><div className="stat-card__top"><span>Расходы за период</span><span className="stat-icon stat-icon--blue">↘</span></div><strong>{periodTotal.toLocaleString('ru-RU')} ₽</strong><small className="stat-note">Выбранный период</small><span className="stat-chart stat-chart--blue">▁▂▁▄▃▅▄▆</span></article>
            <article className="stat-card"><div className="stat-card__top"><span>Операций</span><span className="stat-icon stat-icon--violet">⌁</span></div><strong>{monthExpenses.length}</strong><small className="stat-note">За текущий месяц</small><span className="stat-chart stat-chart--violet">▂▁▃▂▅▃▆▅</span></article>
            <article className="stat-card"><div className="stat-card__top"><span>Бюджет на месяц</span><span className="stat-icon stat-icon--green">◷</span></div><strong>{profile.monthlyBudget.toLocaleString('ru-RU')} ₽</strong><small className="stat-note">Осталось {(profile.monthlyBudget - monthTotal).toLocaleString('ru-RU')} ₽</small><span className="stat-chart stat-chart--green">▁▃▂▄▂▅▃▆</span></article>
          </section>
          <div className="content-grid">
            <section className="panel recent-panel" id="expenses"><div className="panel__heading"><div><h2>Последние расходы</h2><p>Быстрый взгляд на операции</p></div><div className="period-tabs" aria-label="Период расходов">{(['week', 'month', 'all'] as const).map((item) => <button className={period === item ? 'period-tabs__active' : ''} key={item} onClick={() => setPeriod(item)} type="button">{{ week: 'Неделя', month: 'Месяц', all: 'Всё время' }[item]}</button>)}</div></div><div className="recent-list">{periodExpenses.slice(0, 5).map((expense) => <article className="recent-item" key={expense.id}><span className="recent-icon">{expense.category[0]}</span><div><strong>{expense.category}</strong><small>{expense.comment || new Date(`${expense.date}T00:00:00`).toLocaleDateString('ru-RU')}</small></div><b>−{expense.amount.toLocaleString('ru-RU')} ₽</b></article>)}{periodExpenses.length === 0 && <p className="empty-note">Пока нет расходов за этот период.</p>}</div><a className="view-all" href="/expenses" onClick={(event) => navigate(event, '/expenses')}>Все расходы →</a></section>
            <aside className="panel summary-panel"><CategorySummary items={categoryTotals} month={month} /></aside>
          </div>
        </>}
        {route === '/expenses' && <ExpensesPage expenses={expenses} onAdd={openAdd} onEdit={openEdit} onDelete={setDeleting} />}
        {route === '/categories' && <CategoriesPage items={categoryTotals} month={month} />}
        {route === '/reports' && <MonthlyReport expenses={expenses} />}
        {route === '/profile' && <ProfilePage profile={profile} onEdit={() => setProfileDraft({ ...profile })} />}
        {route === 'missing' && <section className="panel route-panel"><h1>Страница не найдена</h1><p>Выберите раздел в меню слева.</p></section>}
        <footer className="footer">Кошелёк · личные финансы <span>Изменения сохраняются в этом браузере</span></footer>
      </main>

      {expenseDraft && <ExpenseForm expenseDraft={expenseDraft} editing={editing} expenses={expenses} setExpenseDraft={setExpenseDraft} saveExpense={saveExpense} />}
      {profileDraft && <ProfileForm profileDraft={profileDraft} setProfileDraft={setProfileDraft} saveProfile={saveProfile} />}
      {deleting && <div className="modal-backdrop" role="presentation"><div className="modal modal--small" role="alertdialog" aria-modal="true" aria-labelledby="delete-dialog-title"><div className="modal__heading"><h2 id="delete-dialog-title">Удалить расход?</h2></div><p>«{deleting.comment || deleting.category}» — {deleting.amount.toLocaleString('ru-RU')} ₽. Это действие нельзя отменить.</p><div className="modal__actions"><button className="button-secondary" type="button" onClick={() => setDeleting(null)}>Отмена</button><button className="button-danger" type="button" onClick={deleteExpense}>Удалить</button></div></div></div>}
    </div>
  )
}

export default App
