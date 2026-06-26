import './Hero.css'

export default function Hero() {
  return (
    <section id="acasa" className="hero">
      <div className="hero__overlay" />

      <div className="hero__logo-wrap">
        <img src="/silviapecamino-site/logo_transparent.png" alt="Silvia Pe Camino" className="hero__logo" />
      </div>

      <div className="hero__content">
        <span className="hero__eyebrow">🐚 Pelerinaje Ghidate</span>
        <h1 className="hero__title">Camino de Santiago</h1>
        <div className="hero__divider">
          <span /><span className="hero__divider-shell">✦</span><span />
        </div>
        <p className="hero__sub">
          Pornește pe Camino alături de mine.<br />
          O călătorie care îți schimbă ritmul, perspectiva<br />
          și felul în care te privești.
        </p>
        <a href="tel:+40737207458" className="hero__btn">REZERVA-TI LOCUL</a>
      </div>

      <a href="#oferte" className="hero__scroll" aria-label="Scroll jos">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-arrow">↓</span>
      </a>
    </section>
  )
}
