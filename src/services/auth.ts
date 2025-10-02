import { readDB, writeDB } from '../utils/storage'
import type { User } from '../types'

const AUTH_KEY = 'cats-auth'

export function getCurrentUser(): User | null {
    try {
        return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null')
    } catch {
        return null
    }
}

export function setCurrentUser(u: User | null) {
    if (u) localStorage.setItem(AUTH_KEY, JSON.stringify(u))
    else localStorage.removeItem(AUTH_KEY)
}

export function signIn(email: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
        const { users } = readDB()
        const user = users.find((u: User) => u.email === email && u.password === password)
        setTimeout(() => {
            if (user) {
                setCurrentUser(user)
                resolve(user)
            } else {
                reject(new Error('Неверные email или пароль'))
            }
        }, 300)
    })
}

export function signUp(data: Pick<User, 'email' | 'password' | 'name'>): Promise<User> {
    return new Promise((resolve, reject) => {
        const db = readDB()
        if (db.users.some((u: any) => u.email === data.email)) {
            return reject(new Error('Пользователь с таким email уже существует'))
        }
        const newUser: User = { id: ++db.lastId, role: 'user', ...data }
        db.users.push(newUser)
        writeDB(db)
        setCurrentUser(newUser)
        setTimeout(() => resolve(newUser), 300)
    })
}

export function signOut() {
    setCurrentUser(null)
}
