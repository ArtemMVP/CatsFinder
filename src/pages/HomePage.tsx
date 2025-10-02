import { useEffect, useState } from 'react'
import { listPets, CAT_BREEDS } from '../services/pets'
import PetCard from '../components/PetCard'

export default function HomePage() {
    const [pets, setPets] = useState<any[]>([])
    const [q, setQ] = useState('')
    const [breed, setBreed] = useState('') // новый фильтр
    const [page, setPage] = useState(1)
    const [hasMore, setHasMore] = useState(true)

    function load(reset = false) {
        const res = listPets({
            q,
            breed: breed || undefined,
            page: reset ? 1 : page,
            perPage: 8,
        })
        setHasMore(res.hasMore)
        if (reset) {
            setPets(res.items)
            setPage(2)
        } else {
            setPets(p => [...p, ...res.items])
            setPage(p => p + 1)
        }
    }

    useEffect(() => {
        load(true)
    }, [])

    // При смене породы сразу перезагружаем список
    useEffect(() => {
        load(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [breed])

    return (
        <div className="grid" style={{ gap: '1rem' }}>
            <div className="card">
                <h2>Потерявшиеся коты</h2>
                <p className="muted">Поиск по кличке или породе</p>

                {/* Поиск */}
                <div style={{ display: 'flex', gap: '.5rem', marginBottom: '.5rem' }}>
                    <input
                        placeholder="Барсик, Сфинкс..."
                        value={q}
                        onChange={e => setQ(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && load(true)}
                    />
                    <button onClick={() => load(true)}>Найти</button>
                </div>

                {/* Фильтр по породам */}
                <div style={{ display: 'flex', gap: '.5rem' }}>
                    <select value={breed} onChange={e => setBreed(e.target.value)}>
                        <option value="">Все породы</option>
                        {CAT_BREEDS.map(b => (
                            <option key={b} value={b}>
                                {b}
                            </option>
                        ))}
                    </select>
                    {breed && (
                        <button
                            onClick={() => setBreed('')}
                            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)' }}
                        >
                            Сбросить породу
                        </button>
                    )}
                </div>
            </div>

            <div className="grid cols-3">
                {pets.map(p => (
                    <PetCard key={p.id} pet={p} />
                ))}
            </div>

            {hasMore && (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button onClick={() => load(false)}>Загрузить ещё</button>
                </div>
            )}
        </div>
    )
}
