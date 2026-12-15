import type { Profile } from '../models/expense'

interface Props { profile: Profile; onEdit: () => void }

export function ProfilePage({ profile, onEdit }: Props) {
  return (<section className="panel route-panel"><div className="route-heading"><div><p className="eyebrow">ЛИЧНЫЕ НАСТРОЙКИ</p><h1>Профиль</h1><p>Имя и месячный бюджет хранятся в этом браузере.</p></div></div><div className="profile-card"><span className="avatar">{profile.name[0]?.toUpperCase()}</span><div><strong>{profile.name}</strong><p>Бюджет: {profile.monthlyBudget.toLocaleString('ru-RU')} ₽ в месяц</p></div><button className="add-button" type="button" onClick={onEdit}>Изменить</button></div></section>)
}
