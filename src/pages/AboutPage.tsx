import hero from '../assets/cat-hero.jpg'

export default function AboutPage() {
    return (
        <div className="card">
            <h2>О проекте</h2>

            <img
                src={hero}
                alt="Cats Finder"
                style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    marginBottom: '0.75rem',
                }}
            />

            <p className="muted">
                Cats Finder — сайт по поиску котиков: желаем найти всех без исключения.
            </p>
        </div>
    )
}
