import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    const mailto = `mailto:silviapecamino@gmail.com?subject=Rezervare%20Camino&body=Nume%3A%20${encodeURIComponent(data.get('name'))}%0ANr.%20telefon%3A%20${encodeURIComponent(data.get('phone'))}%0AMesaj%3A%20${encodeURIComponent(data.get('message'))}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <div className="contact__info">
          <h2 className="contact__title">Hai să mergem pe Camino</h2>
          <p className="contact__desc">
            Ai întrebări sau vrei să rezervi un loc? Scrie-mi și îți răspund cât mai curând.
          </p>
          <a href="mailto:silviapecamino@gmail.com" className="contact__email">
            silviapecamino@gmail.com
          </a>
          <a href="tel:+40737207458" className="contact__phone">
            +40 737 207 458
          </a>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nume</label>
            <input id="name" name="name" type="text" required placeholder="Numele tău" />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Telefon</label>
            <input id="phone" name="phone" type="tel" placeholder="Nr. de telefon" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Mesaj</label>
            <textarea id="message" name="message" rows={4} placeholder="Spune-mi câte ceva…" />
          </div>
          {sent ? (
            <p className="contact__thanks">Mulțumesc! Te contactez în curând. 🙏</p>
          ) : (
            <button type="submit" className="contact__btn">Trimite mesajul</button>
          )}
        </form>
      </div>
    </section>
  )
}
