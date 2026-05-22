import Navbar from "../Components/Navbar";

import "../styles/guild.css";

function Guild() {
  return (
    <>
      <Navbar />

      <div className="guild-page">

        {/* OVERLAY DARK */}
        <div className="guild-overlay"></div>

        {/* PARTÍCULAS DOURADAS */}
        <div className="particles"></div>

        {/* HERO */}
        <section className="guild-hero">

          <h1>- A GUILDA -</h1>

          <p>
            UNIDOS PELA LUZ. FORJADOS NA GUERRA.
          </p>

        </section>

        {/* CONTAINER */}
        <div className="guild-container">

          {/* SIDEBAR */}
          <aside className="guild-sidebar">

            <button className="active">
              SOBRE NÓS
            </button>

            <button>
              NOSSOS PILARES
            </button>

            <button>
              HISTÓRIA
            </button>

            <button>
              CONQUISTAS
            </button>

          </aside>

          {/* CONTEÚDO */}
          <main className="guild-content">

            {/* SOBRE */}
            <section className="about-section">

              <div className="about-text">

                <h2>SOBRE NÓS</h2>

                <p>
                  OS ANJOS DO APOCALIPSE SOMOS MAIS QUE UMA GUILDA,
                  SOMOS UMA IRMANDADE DE GUERREIROS QUE CAMINHAM
                  ENTRE SOMBRAS E LUZ.
                </p>

                <p>
                  AQUI, A HONRA É NOSSO ESCUDO,
                  A UNIÃO É NOSSA FORÇA
                  E A VITÓRIA, NOSSO DESTINO.
                </p>

              </div>

            </section>

            {/* PILARES */}
            <section className="pilares-section">

              <div className="pilares-title">
                NOSSOS PILARES
              </div>

            </section>

            {/* HISTÓRIA */}
            <section className="history-section">

              <div className="history-text">

                <h2>HISTÓRIA</h2>

                <p>
                  NASCEMOS EM TEMPOS DE CAOS,
                  QUANDO O MUNDO ESTAVA À BEIRA
                  DO COLAPSO.
                </p>

                <p>
                  REUNIMOS GUERREIROS DE DIFERENTES
                  TERRAS COM UM ÚNICO PROPÓSITO:
                  MANTER ACESA A CHAMA DA RESISTÊNCIA.
                </p>

                <p>
                  NOSSA JORNADA É ESCRITA COM SANGUE,
                  CORAGEM E IRMANDADE.
                </p>

              </div>

            </section>

          </main>

        </div>

      </div>
    </>
  );
}

export default Guild;