import "./RadioEpisodes.css";

/**
 * RadioEpisodes: Sezione "Nuovi episodi radio" con carousel scrollabile
 * Card con immagine quadrata e titolo sotto
 */

const RadioEpisodes = () => {
  const episodes = [
    {
      id: 1,
      image: "/src/assets/images/2a.png",
      title: "Prologo con Abuelo",
    },
    {
      id: 2,
      image: "/src/assets/images/2b.png",
      title: "The Wanderer",
    },
    {
      id: 3,
      image: "/src/assets/images/2c.png",
      title: "Michael Bublé & Carly Pearce",
    },
    {
      id: 4,
      image: "/src/assets/images/2d.png",
      title: "Stephan Moccio: The Zane Lowe Interview",
    },
    {
      id: 5,
      image: "/src/assets/images/2e.png",
      title: "Chart Spotlight: Julia Michaels",
    },
  ];

  return (
    <section className="radio-episodes-section">
      <h2 className="section-title">Nuovi episodi radio</h2>

      <div className="episodes-carousel">
        <div className="episodes-container">
          <div className="episodes-slides">
            {episodes.map((episode) => (
              <div key={episode.id} className="episode-card">
                <img
                  src={episode.image}
                  alt={episode.title}
                  className="episode-image"
                />
                <p className="episode-title">{episode.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RadioEpisodes;
