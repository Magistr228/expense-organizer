import type { Dispatch, FormEvent, SetStateAction } from 'react'

import type { Profile } from '../models/expense'

interface Props { profileDraft: Profile; setProfileDraft: Dispatch<SetStateAction<Profile | null>>; saveProfile: (event: FormEvent<HTMLFormElement>) => void }

export function ProfileForm({ profileDraft, setProfileDraft, saveProfile }: Props) {
  return (<div className="modal-backdrop" role="presentation"><div className="modal" role="dialog" aria-modal="true" aria-labelledby="profile-dialog-title"><div className="modal__heading"><h2 id="profile-dialog-title">Настроить профиль</h2><button className="modal__close" type="button" onClick={() => setProfileDraft(null)} aria-label="Закрыть">×</button></div><form onSubmit={saveProfile} className="modal__form"><label>Имя<input type="text" required maxLength={40} value={profileDraft.name} onChange={(event) => setProfileDraft({ ...profileDraft, name: event.target.value })} /></label><label>Бюджет на месяц, ₽<input type="number" min="0" step="0.01" required value={profileDraft.monthlyBudget} onChange={(event) => setProfileDraft({ ...profileDraft, monthlyBudget: Number(event.target.value) })} /></label><p className="modal__hint">Настройки сохраняются только в этом браузере.</p><div className="modal__actions"><button className="button-secondary" type="button" onClick={() => setProfileDraft(null)}>Отмена</button><button className="add-button" type="submit">Сохранить профиль</button></div></form></div></div>)
}
