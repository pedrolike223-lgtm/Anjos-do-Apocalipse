import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";

import About from "../Components/AboutGuild";
import Recruitment from "../Components/Recruitment";

import News from "../Components/News";

import GuildStatus from "../Components/GuildStatus";
import Events from "../Components/Events";

import Gallery from "../Components/Gallery";

function Home() {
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
  );
}

export default Home;