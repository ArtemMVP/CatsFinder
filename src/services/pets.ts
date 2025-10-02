
import { readDB, writeDB } from '../utils/storage';
import type { Pet } from '../types';

export const CAT_BREEDS = [
  'Британец','Сфинкс','Скоттиш-фолд','Мейн-кун','Сиамская','Персидская','Абиссинская','Русская голубая','Бенгальская','Другая'
];

export function listPets(query?: { q?: string; breed?: string; userId?: number; page?: number; perPage?: number }){
  const { pets } = readDB();
  let items = (pets as Pet[]).filter(p => p.type === 'Кот'); // cats only
  if (query?.q){
    const q = query.q.toLowerCase();
    items = items.filter(p => p.name.toLowerCase().includes(q) || (p.breed||'').toLowerCase().includes(q));
  }
  if (query?.breed){
    items = items.filter(p => (p.breed||'').toLowerCase() === query.breed!.toLowerCase());
  }
  if (query?.userId){
    items = items.filter(p => p.userId === query.userId);
  }
  const page = query?.page ?? 1;
  const perPage = query?.perPage ?? 8;
  const offset = (page-1)*perPage;
  const paged = items.slice(offset, offset + perPage);
  return { items: paged, total: items.length, page, perPage, hasMore: offset + perPage < items.length };
}

export function getPet(id: number){ const { pets } = readDB(); return pets.find((p:Pet)=>p.id===id) as Pet | undefined; }

export function createPet(data: Omit<Pet,'id'|'type'>): Pet {
  const db = readDB();
  const newPet: Pet = { ...data, type: 'Кот', id: ++db.lastId };
  db.pets.unshift(newPet);
  writeDB(db);
  return newPet;
}

export function updatePet(id: number, data: Partial<Pet>): Pet {
  const db = readDB();
  const idx = db.pets.findIndex((p:Pet)=>p.id===id);
  if (idx === -1) throw new Error('Питомец не найден');
  db.pets[idx] = { ...db.pets[idx], ...data, type: 'Кот' };
  writeDB(db);
  return db.pets[idx];
}

export function removePet(id: number){
  const db = readDB();
  db.pets = db.pets.filter((p:Pet)=>p.id!==id);
  writeDB(db);
}
