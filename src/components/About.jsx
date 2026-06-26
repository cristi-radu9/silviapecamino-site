import './About.css'

export default function About() {
  return (
    <section id="despre" className="about">

      <div className="about__pull-quote">
        <span className="about__pull-mark">"</span>
        <p>Camino mă chema să mă cunosc mai bine,<br />să mă vindec, să mă iert.</p>
      </div>

      <div className="about__inner">
        <div className="about__header">
          <h2 className="about__title">Cum am descoperit Camino</h2>
        </div>

        <div className="about__blocks">
          <div className="about__block">
            <p>
              Acum mai bine de zece ani am auzit pentru prima dată de Camino, citind
              Alchimistul. Nu știam aproape nimic despre acest drum, dar ceva din mine a
              răspuns instantaneu. A apărut o dorință pe care nu o puteam explica și care
              nu m-a mai părăsit niciodată.
            </p>
          </div>

          <div className="about__block">
            <p>
              Au trecut ani până să îmi cumpăr biletul de avion. Ani în care viața m-a
              pus la încercare. Am trecut prin perioade grele, am căzut și m-am ridicat
              de mai multe ori. Am înțeles ce înseamnă durerea, nesiguranța și lupta cu
              propriile umbre.
            </p>
          </div>

          <div className="about__block about__block--wide">
            <p>
              Și într-o zi am decis să plec. <strong>Singură.</strong> Cu un rucsac în
              spate, un jurnal și o întrebare:
            </p>
          </div>
        </div>

        <div className="about__closing">
          <p className="about__question">
            Cine sunt eu, dincolo de toate rolurile pe care le joc?
          </p>
        </div>
      </div>

    </section>
  )
}
