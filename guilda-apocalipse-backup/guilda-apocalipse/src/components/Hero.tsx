import heroBg from "../assets/hero.jpg"

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroBg})`
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>
          -ANJOS-DO-APOCALIPSE-
        </h1>

        <span>
          NÃO SOMOS A LUZ. SOMOS O FIM.
        </span>

      </div>
    </section>
  )
}