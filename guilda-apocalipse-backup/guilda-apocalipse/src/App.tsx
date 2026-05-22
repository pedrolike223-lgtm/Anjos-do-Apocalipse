import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Recruitment from "./components/Recruitment"
import NewsPanel from "./components/NewsPanel"
import GuildStatus from "./components/GuildStatus"
import Events from "./components/Events"

import "./App.css"

export default function App() {
  return (
    <div className="site">

      <Navbar />

      <Hero />

      <main className="main-grid">

        <div className="left-column">
          <About />
          <Recruitment />
        </div>

        <div className="center-column">
          <NewsPanel />
        </div>

        <div className="right-column">
          <GuildStatus />
          <Events />
        </div>

      </main>



    </div>
  )
}