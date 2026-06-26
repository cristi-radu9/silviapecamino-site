import './Offers.css'

const features = [
  { icon: '🧭', text: 'Ghidare pe tot parcursul pelerinajului' },
  { icon: '📋', text: 'Suport înainte de plecare' },
  { icon: '🎒', text: 'Consultanță pentru echipament' },
  { icon: '👥', text: 'Grup restrâns' },
  { icon: '🌿', text: 'Experiență autentică' },
]

export default function Offers() {
  return (
    <section id="oferte" className="offers">
      <div className="offers__inner">

        <div className="offers__header">
          <span className="offers__badge">Septembrie 2025</span>
          <h2 className="offers__title">Camino Portughez</h2>
          <p className="offers__dates">01 – 15 Septembrie</p>
        </div>

        <div className="offers__grid">
          {features.map(f => (
            <div key={f.text} className="offers__feature">
              <span className="offers__feature-icon">{f.icon}</span>
              <span className="offers__feature-text">{f.text}</span>
            </div>
          ))}
        </div>

        <div className="offers__bonus">
          <div className="offers__bonus-inner">
            <span className="offers__bonus-icon">🎁</span>
            <div>
              <p className="offers__bonus-title">Cadou inclus</p>
              <p className="offers__bonus-text">
                Jurnalul Pelerinului — un ghid personal al călătoriei tale, cu exerciții de coaching
                pentru claritate, rugăciuni și pagini dedicate gândurilor și reflecțiilor tale.
              </p>
            </div>
          </div>
        </div>

        <div className="offers__cta-wrap">
          <a href="tel:+40737207458" className="offers__cta">
            Rezervă locul tău
          </a>
          <p className="offers__cta-note">Locuri limitate · Sună acum</p>
        </div>

      </div>
    </section>
  )
}
