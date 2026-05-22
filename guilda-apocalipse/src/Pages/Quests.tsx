import Navbar from "../Components/Navbar";

import "../styles/Quests.css";

function Quests() {

  const playVideo = (
    e: React.MouseEvent<HTMLButtonElement>,
    videoId: string
  ) => {

    const container =
      e.currentTarget.parentElement;

    if (!container) return;

    container.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1"
        title="Quest Video"
        allow="autoplay"
        allowfullscreen
      ></iframe>
    `;
  };

  return (

    <>
      <Navbar />

      <div className="quests-page">

        <div className="quests-overlay"></div>

        {/* HERO */}
        <section className="quests-hero">

          <h1>- QUESTS -</h1>

          <p>
            DOMINE OS DESAFIOS. CONQUISTE A GLÓRIA.
          </p>

        </section>

        {/* PAINEL */}
        <section className="quests-board">

          <h2 className="board-title">
            MURAL DE MISSÕES
          </h2>

          {/* GRID */}
          <div className="quests-grid">

            {/* CARD 1 */}
            <div className="quest-card">

              <div className="custom-video">

                <img
                  className="video-thumb"
                  src="https://img.youtube.com/vi/KXIyqsETrK4/maxresdefault.jpg"
                  alt="Quest"
                />

                <button
                  className="custom-play"
                  onClick={(e) =>
                    playVideo(e, "KXIyqsETrK4")
                  }
                >
                  ▶
                </button>

              </div>

              <div className="quest-info">

                <h3>
                  Quest Arma Elemental 80
                </h3>

                <p>
                  DOMINE O CAMINHO PARA A ARMA ELEMENTAL 80.
DESCUBRA AS MELHORES ROTAS DE FARM,
PROGRESSÃO EFICIENTE E ESTRATÉGIAS
ESSENCIAIS PARA EVOLUIR SEU PERSONAGEM
E DESPERTAR O VERDADEIRO PODER ELEMENTAL.
                </p>

              </div>

            </div>

            {/* CARD 2 */}
            <div className="quest-card">

              <div className="custom-video">

                <img
                  className="video-thumb"
                  src="https://img.youtube.com/vi/0ZvLNJwPLys/maxresdefault.jpg"
                  alt="Quest"
                />

                <button
                  className="custom-play"
                  onClick={(e) =>
                    playVideo(e, "0ZvLNJwPLys")
                  }
                >
                  ▶
                </button>

              </div>

              <div className="quest-info">

                <h3>
                  Craft Capa Épica
                </h3>

                <p>
                  DESVENDE OS SEGREDOS DA CAPA ÉPICA.
APRENDA AS MELHORES FORMAS DE OBTENÇÃO,
OS DESAFIOS NECESSÁRIOS E AS ESTRATÉGIAS
IDEAIS PARA CONQUISTAR UM DOS ITENS
MAIS PODEROSOS E RAROS DO JOGO.
                </p>

              </div>

            </div>

            {/* CARD 3 */}
            <div className="quest-card">

              <div className="custom-video">

                <img
                  className="video-thumb"
                  src="https://img.youtube.com/vi/kb95i5dDFtY/maxresdefault.jpg"
                  alt="Quest"
                />

                <button
                  className="custom-play"
                  onClick={(e) =>
                    playVideo(e, "kb95i5dDFtY")
                  }
                >
                  ▶
                </button>

              </div>

              <div className="quest-info">

                <h3>
                  Guia Acc Eternos 80
                </h3>

                <p>
                DESCUBRA COMO CONQUISTAR O KIT ACC ETERNO 80.
VEJA AS MELHORES ROTAS DE FARM, OS MATERIAIS
NECESSÁRIOS E AS ESTRATÉGIAS MAIS EFICIENTES
PARA EVOLUIR SEU EQUIPAMENTO E ALCANÇAR
UM NOVO NÍVEL DE PODER NO ENDGAME.
                </p>

              </div>

            </div>

            {/* CARD 4 */}
            <div className="quest-card">

              <div className="custom-video">

                <img
                  className="video-thumb"
                  src="https://img.youtube.com/vi/bzs5ZTLWSOw/maxresdefault.jpg"
                  alt="Quest"
                />

                <button
                  className="custom-play"
                  onClick={(e) =>
                    playVideo(e, "bzs5ZTLWSOw")
                  }
                >
                  ▶
                </button>

              </div>

              <div className="quest-info">

                <h3>
                  Guia completo pra iniciantes em Shaiya
                </h3>

                <p>
                  COMECE SUA JORNADA DA MANEIRA CERTA.
UM GUIA COMPLETO PARA INICIANTES COM
DICAS DE EVOLUÇÃO, FARM, EQUIPAMENTOS,
MISSÕES ESSENCIAIS E TUDO O QUE VOCÊ
PRECISA PARA CRESCER RAPIDAMENTE NO JOGO.
                </p>

              </div>

            </div>

          </div>

        </section>

      </div>

    </>

  );

}

export default Quests;