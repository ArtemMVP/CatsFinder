import { readDB, writeDB } from '../utils/storage'
import type { User, Role } from '../types'

export function listUsers(): User[] {
    const { users } = readDB()
    return users as User[]
}

export function getUser(id: number): User | undefined {
    const { users } = readDB()
    return (users as User[]).find(u => u.id === id)
}

export function emailExists(email: string, excludeId?: number): boolean {
    const { users } = readDB()
    return (users as User[]).some(u => u.email === email && u.id !== excludeId)
}

export function updateUser(
    id: number,
    data: Partial<Pick<User, 'email' | 'name' | 'role' | 'password'>>
): User {
    const db = readDB()
    const idx = db.users.findIndex((u: User) => u.id === id)
    if (idx === -1) throw new Error('Пользователь не найден')

    if (data.email && emailExists(data.email, id)) {
        throw new Error('Пользователь с таким email уже существует')
    }

    db.users[idx] = { ...db.users[idx], ...data }
    writeDB(db)
    return db.users[idx] as User
}

export function removeUser(id: number) {
    const db = readDB()
    db.users = db.users.filter((u: User) => u.id !== id)
    // каскадно можно удалить и его объявления (если нужно):
    db.pets = db.pets.filter((p: any) => p.userId !== id)
    writeDB(db)
}
