import news1 from "../assets/news1.jpg"
import news2 from "../assets/news2.jpg"
import news3 from "../assets/news3.jpg"

export default function NewsPanel() {
  return (
    <div className="panel">

      <h2>NOTÍCIAS</h2>

      <div className="news-item">

        <img src={news1} alt="" />

        <div>

          <h3>GUERRA ÉPICA EM KANOS!</h3>

          <p>
            -Anjos-Do-Apocalipse-
            conquista mais uma vitória
            incrível no campo de batalha!
          </p>

        </div>

      </div>

      <div className="news-item">

        <img src={news2} alt="" />

        <div>

          <h3>NOVOS MEMBROS</h3>

          <p>
            Sejam bem-vindos aos nossos
            novos guerreiros que acabam
            de se juntar à nossa irmandade!
          </p>

        </div>

      </div>

      <div className="news-item">

        <img src={news3} alt="" />

        <div>

          <h3>EVENTO GUILDA: CAÇA AO TESOURO</h3>

          <p>
            Participe do nosso evento especial
            e concorra a prêmios épicos!
          </p>

        </div>

      </div>

      <button className="join-btn">
        VER TODAS AS NOTÍCIAS
      </button>

    </div>
  )
}