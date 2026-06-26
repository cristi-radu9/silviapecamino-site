import './Testimonials.css'

const testimonials = [
  {
    quote: 'O experiență care mi-a schimbat perspectiva asupra vieții. Fiecare pas pe Camino a fost o lecție despre mine.',
    name: 'Maria',
    role: 'Participantă 2024',
  },
  {
    quote: 'Silvia a fost mai mult decât un ghid — a fost un suflet care a știut exact când să fie prezentă și când să îți lase spațiu.',
    name: 'Andrei',
    role: 'Participant 2024',
  },
  {
    quote: 'Nu mă așteptam să plec cu atât de mult în suflet. Grupul restrâns a făcut totul autentic și profund.',
    name: 'Elena',
    role: 'Participantă 2023',
  },
]

export default function Testimonials() {
  return (
    <section id="testimoniale" className="testimonials">
      <div className="testimonials__inner">
        <div className="testimonials__header">
          <span className="testimonials__label">Testimoniale</span>
          <h2 className="testimonials__title">Ce spun cei care au mers pe Camino</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`t-card ${i === 1 ? 't-card--featured' : ''}`}>
              <div className="t-card__stars">★★★★★</div>
              <p className="t-card__quote">"{t.quote}"</p>
              <div className="t-card__author">
                <div className="t-card__avatar">{t.name[0]}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="testimonials__note">
          * Testimonialele vor fi actualizate cu experiențele reale ale participanților.
        </p>
      </div>
    </section>
  )
}
