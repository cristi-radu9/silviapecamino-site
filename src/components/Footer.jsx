import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__logo">✦ Silvia Pe Camino</p>
      <p className="footer__copy">© {new Date().getFullYear()} Silvia Pe Camino. Toate drepturile rezervate.</p>
    </footer>
  )
}
