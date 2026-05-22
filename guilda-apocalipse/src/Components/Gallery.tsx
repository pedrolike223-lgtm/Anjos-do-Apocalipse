import gal1 from "../assets/gal1.jpg";
import gal2 from "../assets/gal2.jpg";
import gal3 from "../assets/gal3.jpg";
import gal4 from "../assets/gal4.jpg";
import news3 from "../assets/news3.jpg";

export default function Gallery() {
  return (
    <section className="gallery">

      <div className="gallery-panel">

        <h2 className="gallery-title">
          GALERIA
        </h2>

        <div className="gallery-grid">
          <img src={gal1} alt="" />
          <img src={gal2} alt="" />
          <img src={gal3} alt="" />
          <img src={gal4} alt="" />
          <img src={news3} alt="" />
        </div>

      </div>

    </section>
  );
}