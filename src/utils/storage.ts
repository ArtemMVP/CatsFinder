
const KEY = 'cats-db';
export type DB = { users: any[]; pets: any[]; lastId: number };

export function init(): DB {
  const seeded: DB = {
    users: [
      { id: 1, email: 'user@mail.com', password: '123456', name: 'Иван', role: 'user' },
      { id: 2, email: 'admin@mail.com', password: 'admin123', name: 'Админ', role: 'admin' }
    ],
    pets: [{
      id: 1, userId: 1, name: 'Барсик', type: 'Кот', breed:'Британец',
      photo: '', description:'Пугливый, откликается на Барсик', contacts:'@ivan_telegram',
      dateLost: new Date().toISOString().slice(0,10)
    }],
    lastId: 2
  };
  localStorage.setItem(KEY, JSON.stringify(seeded));
  return seeded;
}

export function readDB(): DB {
  try { return JSON.parse(localStorage.getItem(KEY) || '') } catch { return init(); }
}
export function writeDB(db: DB){ localStorage.setItem(KEY, JSON.stringify(db)); }
export function resetDB(){ localStorage.removeItem(KEY); init(); }
