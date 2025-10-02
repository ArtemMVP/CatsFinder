import { useEffect, useMemo, useState } from 'react'
import PetCard from '../components/PetCard'
import { listPets, removePet } from '../services/pets'
import { listUsers, updateUser, removeUser, getUser } from '../services/users'
import type { User, Role } from '../types'
import { useAuth } from '../context/auth.store'

type Tab = 'pets' | 'users'

export default function AdminPage() {
    const [tab, setTab] = useState<Tab>('pets')
    const [tick, setTick] = useState(0)
    const { user: current, signOut, init } = useAuth()

    useEffect(() => { init() }, [init])

    // --- PETS ---
    const petsRes = useMemo(() => listPets({ page: 1, perPage: 500 }), [tick])

    function onDeletePet(id: number) {
        if (confirm('Удалить объявление?')) {
            removePet(id)
            setTick(t => t + 1)
        }
    }

    // --- USERS ---
    const [usersVersion, setUsersVersion] = useState(0)
    const users = useMemo(() => listUsers(), [usersVersion])

    const [editId, setEditId] = useState<number | null>(null)
    const [form, setForm] = useState<{ name: string; email: string; role: Role; password: string }>({
        name: '', email: '', role: 'user', password: ''
    })
    const editingUser = editId ? getUser(editId) : null

    useEffect(() => {
        if (editingUser) {
            setForm({
                name: editingUser.name,
                email: editingUser.email,
                role: editingUser.role,
                password: '' // пусто, если не меняем
            })
        } else {
            setForm({ name: '', email: '', role: 'user', password: '' })
        }
    }, [editId])

    function startEdit(id: number) { setEditId(id) }
    function cancelEdit() { setEditId(null) }

    function onChange<K extends keyof typeof form>(key: K, v: (typeof form)[K]) {
        setForm(prev => ({ ...prev, [key]: v }))
    }

    function saveUser() {
        if (!editId) return
        if (!form.name.trim()) return alert('Введите имя')
        if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) return alert('Некорректный email')

        try {
            const payload: Partial<User> = {
                name: form.name.trim(),
                email: form.email.trim(),
                role: form.role,
            }
            if (form.password.trim()) payload.password = form.password.trim()

            const updated = updateUser(editId, payload)

            // если админ отредактировал СВОЙ аккаунт — обновим localStorage авторизации
            if (current && updated.id === current.id) {
                // Обновляем current в localStorage (перелогинимся простым способом)
                localStorage.setItem('cats-auth', JSON.stringify(updated))
            }

            setEditId(null)
            setUsersVersion(v => v + 1)
            alert('Изменения сохранены')
        } catch (e: any) {
            alert(e.message || 'Ошибка сохранения')
        }
    }

    function deleteUser(id: number) {
        if (!confirm('Удалить пользователя и его объявления?')) return
        // нельзя удалить себя, чтобы не «потерять» управление в текущей сессии
        if (current?.id === id) {
            if (!confirm('Вы удаляете свой аккаунт. Вы будете разлогинены. Продолжить?')) return
        }
        removeUser(id)
        setUsersVersion(v => v + 1)
        if (current?.id === id) {
            signOut()
        }
    }

    return (
        <div className="grid" style={{ gap: '1rem' }}>
            <div className="card" style={{ display: 'flex', gap: '.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h2>Админка</h2>
                    <p className="muted">Вы вошли как: {current?.name} ({current?.email})</p>
                </div>
                <div style={{ display: 'flex', gap: '.5rem' }}>
                    <button onClick={() => setTab('pets')} style={tab === 'pets' ? { filter: 'brightness(1.05)' } : {}}>Объявления</button>
                    <button onClick={() => setTab('users')} style={tab === 'users' ? { filter: 'brightness(1.05)' } : {}}>Пользователи</button>
                </div>
            </div>

            {tab === 'pets' && (
                <>
                    <div className="card">
                        <p className="muted">Всего объявлений: {petsRes.total}</p>
                    </div>
                    <div className="grid cols-3">
                        {petsRes.items.map(p => (
                            <PetCard key={p.id} pet={p} onDelete={onDeletePet} />
                        ))}
                    </div>
                </>
            )}

            {tab === 'users' && (
                <div className="card">
                    <h3>Все пользователи</h3>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '.5rem' }}>
                            <thead>
                            <tr className="muted">
                                <th style={{ textAlign: 'left', padding: '.5rem' }}>ID</th>
                                <th style={{ textAlign: 'left', padding: '.5rem' }}>Имя</th>
                                <th style={{ textAlign: 'left', padding: '.5rem' }}>Email</th>
                                <th style={{ textAlign: 'left', padding: '.5rem' }}>Роль</th>
                                <th style={{ textAlign: 'left', padding: '.5rem' }}>Действия</th>
                            </tr>
                            </thead>
                            <tbody>
                            {users.map(u => (
                                <tr key={u.id} style={{ borderTop: '1px solid var(--border)' }}>
                                    <td style={{ padding: '.5rem' }}>{u.id}</td>
                                    <td style={{ padding: '.5rem' }}>
                                        {editId === u.id ? (
                                            <input value={form.name} onChange={e => onChange('name', e.target.value)} />
                                        ) : (
                                            u.name
                                        )}
                                    </td>
                                    <td style={{ padding: '.5rem' }}>
                                        {editId === u.id ? (
                                            <input value={form.email} onChange={e => onChange('email', e.target.value)} />
                                        ) : (
                                            u.email
                                        )}
                                    </td>
                                    <td style={{ padding: '.5rem' }}>
                                        {editId === u.id ? (
                                            <select value={form.role} onChange={e => onChange('role', e.target.value as Role)}>
                                                <option value="user">user</option>
                                                <option value="admin">admin</option>
                                            </select>
                                        ) : (
                                            <span className="tag">{u.role}</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '.5rem', display: 'flex', gap: '.5rem' }}>
                                        {editId === u.id ? (
                                            <>
                                                <input
                                                    placeholder="Новый пароль (необязательно)"
                                                    type="password"
                                                    value={form.password}
                                                    onChange={e => onChange('password', e.target.value)}
                                                    style={{ maxWidth: 220 }}
                                                />
                                                <button onClick={saveUser}>Сохранить</button>
                                                <button onClick={cancelEdit} style={{ background: 'transparent', border: '1px solid var(--border)' }}>
                                                    Отмена
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => startEdit(u.id)}>Редактировать</button>
                                                <button
                                                    onClick={() => deleteUser(u.id)}
                                                    style={{ background: 'linear-gradient(135deg,#ef4444,#b91c1c)' }}
                                                >
                                                    Удалить
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="muted" style={{ padding: '.5rem' }}>
                                        Нет пользователей
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                    <p className="muted" style={{ marginTop: '.5rem' }}>
                        Примечание: при удалении пользователя удаляются и его объявления.
                    </p>
                </div>
            )}
        </div>
    )
}

