import { useMemo, useState } from 'react'
import { CAT_BREEDS_GUIDE } from '../data/catBreeds'

export default function BreedsGuidePage() {
    const [q, setQ] = useState('')
    const [size, setSize] = useState('')
    const [coat, setCoat] = useState('')

    const list = useMemo(() => {
        return CAT_BREEDS_GUIDE.filter(b => {
            const matchQ =
                !q ||
                b.name.toLowerCase().includes(q.toLowerCase()) ||
                (b.description?.toLowerCase().includes(q.toLowerCase()) ?? false)
            const matchSize = !size || b.size === (size as any)
            const matchCoat = !coat || b.coat === (coat as any)
            return matchQ && matchSize && matchCoat
        })
    }, [q, size, coat])

    return (
        <div className="grid" style={{ gap: '1rem' }}>
            <div className="card">
                <h2>Справочник пород кошек</h2>
                <p className="muted">Краткие описания популярных пород: происхождение, размер, характер, особенности ухода.</p>

                <div style={{ display: 'grid', gap: '.5rem', gridTemplateColumns: '1fr 1fr 1fr', marginTop: '.5rem' }}>
                    <input
                        placeholder="Поиск по названию/описанию"
                        value={q}
                        onChange={e => setQ(e.target.value)}
                        style={{ gridColumn: 'span 2' }}
                    />
                    <select value={size} onChange={e => setSize(e.target.value)}>
                        <option value="">Размер (все)</option>
                        <option value="маленькая">маленькая</option>
                        <option value="средняя">средняя</option>
                        <option value="крупная">крупная</option>
                    </select>
                    <select value={coat} onChange={e => setCoat(e.target.value)}>
                        <option value="">Тип шерсти (все)</option>
                        <option value="короткошёрстная">короткошёрстная</option>
                        <option value="длинношёрстная">длинношёрстная</option>
                        <option value="безшёрстная">безшёрстная</option>
                    </select>
                    {(size || coat || q) && (
                        <button
                            onClick={() => {
                                setQ('')
                                setSize('')
                                setCoat('')
                            }}
                            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)' }}
                        >
                            Сбросить фильтры
                        </button>
                    )}
                </div>
            </div>

            <div className="grid cols-3">
                {list.map(b => (
                    <article key={b.id} className="card" id={b.id}>
                        <h3 style={{ marginBottom: '.25rem' }}>{b.name}</h3>
                        <div className="muted" style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '.5rem' }}>
                            {b.origin && <span className="tag">Происхождение: {b.origin}</span>}
                            {b.size && <span className="tag">Размер: {b.size}</span>}
                            {b.coat && <span className="tag">Шерсть: {b.coat}</span>}
                            {b.temperament?.length ? <span className="tag">Характер: {b.temperament.join(', ')}</span> : null}
                        </div>
                        <p className="muted">{b.description}</p>
                    </article>
                ))}
                {list.length === 0 && <p className="muted">Ничего не найдено…</p>}
            </div>
        </div>
    )
}
