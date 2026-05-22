import { useState } from "react";

import Navbar from "../Components/Navbar";

import "../styles/Eventos.css";

function EventosPage() {

  const [filtro, setFiltro] = useState("todos");

  const eventos = [
    {
      id: 1,
      titulo: "GUERRA POR PONTOS",
      status: "ativo",
      texto:
        "Conquiste pontos para sua guilda através de batalhas e missões especiais.",
      imagem:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420",
    },

    {
      id: 2,
      titulo: "DROP ESPECIAL",
      status: "ativo",
      texto:
        "Monstros especiais surgirão pelo mapa com chances aumentadas de drops raros.",
      imagem:
        "https://images.unsplash.com/photo-1542751110-97427bbecf20",
    },

    {
      id: 3,
      titulo: "CERCO À KANOS",
      status: "futuro",
      texto:
        "Prepare sua guilda para o maior desafio do reino.",
      imagem:
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8",
    },

    {
      id: 4,
      titulo: "TORNEIO REAL",
      status: "encerrado",
      texto:
        "O torneio terminou e os campeões foram consagrados.",
      imagem:
        "https://images.unsplash.com/photo-1511882150382-421056c89033",
    },
  ];

  const eventosFiltrados =
    filtro === "todos"
      ? eventos
      : eventos.filter((evento) => evento.status === filtro);

  return (
    <>
      <Navbar />

      <div className="eventos-page">

        <div className="eventos-overlay"></div>

        {/* HERO */}
        <section className="eventos-hero">

          <h1>- EVENTOS -</h1>

          <p>
            PARTICIPE DOS EVENTOS E CONQUISTE
            RECOMPENSAS ÉPICAS
          </p>

        </section>

        {/* TABS */}
        <section className="eventos-tabs">

          <button
            className={filtro === "todos" ? "active" : ""}
            onClick={() => setFiltro("todos")}
          >
            TODOS OS EVENTOS
          </button>

          <button
            className={filtro === "ativo" ? "active" : ""}
            onClick={() => setFiltro("ativo")}
          >
            EVENTOS ATIVOS
          </button>

          <button
            className={filtro === "futuro" ? "active" : ""}
            onClick={() => setFiltro("futuro")}
          >
            PRÓXIMOS EVENTOS
          </button>

          <button
            className={filtro === "encerrado" ? "active" : ""}
            onClick={() => setFiltro("encerrado")}
          >
            ENCERRADOS
          </button>

        </section>

        {/* EVENTOS */}
        <section className="eventos-list">

          {eventosFiltrados.map((evento) => (

            <div className="evento-card" key={evento.id}>

              <img
                src={evento.imagem}
                alt={evento.titulo}
              />

              <div className="evento-info">

                <h2>
                  {evento.titulo}
                </h2>

                <span
                  className={`evento-status ${evento.status}`}
                >
                  {evento.status === "ativo" &&
                    "● EVENTO ATIVO"}

                  {evento.status === "futuro" &&
                    "● PRÓXIMO EVENTO"}

                  {evento.status === "encerrado" &&
                    "● EVENTO ENCERRADO"}
                </span>

                <p>
                  {evento.texto}
                </p>

              </div>

              <button className="evento-btn">
                VER DETALHES
              </button>

            </div>

          ))}

        </section>

      </div>
    </>
  );
}

export default EventosPage;