import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

export default function Navbar() {

  return (

    <header className="navbar">

      <div className="nav-container">

        <Link to="/">

          <img
            src={logo}
            className="nav-logo"
            alt="Logo da Guilda"
          />

        </Link>

        <ul className="nav-menu">

  <li>
    <Link to="/">
      HOME
    </Link>
  </li>

  <li>
    <Link to="/guilda">
      A GUILDA
    </Link>
  </li>

  <li>
    <Link to="/quests">
      QUESTS
    </Link>
  </li>

  <li>
    <Link to="/eventos">
      EVENTOS
    </Link>
  </li>

  <li>
    <Link to="/regras">
      REGRAS
    </Link>
  </li>

  <li>
    <Link to="/galeria">
      GALERIA
    </Link>
  </li>

</ul>

        <button className="discord-btn">
          🎮 ENTRAR DISCORD
        </button>

      </div>

    </header>

  );

}