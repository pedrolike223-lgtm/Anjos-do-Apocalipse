import logo from "../assets/logo.png"

export default function Navbar(){
  return(
    <header className="navbar">

      <div className="nav-container">

        <img src={logo} className="nav-logo" />

        <ul className="nav-menu">
          <li>HOME</li>
          <li>A GUILDA</li>
          <li>MEMBROS</li>
          <li>EVENTOS</li>
          <li>WARS</li>
          <li>RANKING</li>
          <li>GALERIA</li>
          <li>CONTATO</li>
        </ul>

        <button className="discord-btn">
          🎮 ENTRAR DISCORD
        </button>

      </div>

    </header>
  )
}