import Navbar from "./components/Navbar"
import Hero from "./components/Hero"

import About from "./components/AboutGuild"
import Recruitment from "./components/Recruitment"

import News from "./components/News";

import GuildStatus from "./components/GuildStatus"
import Events from "./components/Events"
import Gallery from "./components/Gallery";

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
          <News />
        </div>

        <div className="right-column">
          <GuildStatus />
          <Events />
        </div>
        <Gallery />
      </main>

    </div>
  )
}