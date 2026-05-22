export default function Ranking() {
  return (
    <div>

      <div className="panel">

        <h2>STATUS DA GUILDA</h2>

        <ul className="ranking-list">

          <li>
            <span>Líder:</span>
            <span>-Anjos-Do-Apocalipse-</span>
          </li>

          <li>
            <span>Membros:</span>
            <span>78 / 100</span>
          </li>

          <li>
            <span>Nível da Guilda:</span>
            <span>5</span>
          </li>

          <li>
            <span>Nação:</span>
            <span>⚔</span>
          </li>

        </ul>

      </div>

      <div
        className="panel"
        style={{ marginTop: "18px" }}
      >

        <h2>PRÓXIMOS EVENTOS</h2>

        <ul className="ranking-list">

          <li>
            <span>GUERRA POR PONTOS</span>
          </li>

          <li>
            <span>DEFESA DE KANOS</span>
          </li>

          <li>
            <span>DROP ESPECIAL</span>
          </li>

        </ul>

        <button className="join-btn">
          VER CALENDÁRIO COMPLETO
        </button>

      </div>

    </div>
  )
}