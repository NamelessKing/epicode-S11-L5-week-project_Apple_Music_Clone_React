import "./HeroSection.css";

/**
 * HeroSection: Sezione "Novità" con carousel scrollabile
 * Mobile: scroll touch
 * Desktop: scroll con mouse/trackpad
 */

const HeroSection = () => {
  const banners = [
    {
      id: 1,
      image: "/src/assets/images/1a.png",
      category: "NUOVA STAZIONE RADIO",
      title: "Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill",
    },
    {
      id: 2,
      image: "/src/assets/images/1b.png",
      category: "NUOVA STAZIONE RADIO",
      title: "Ecco la nuova casa della musica latina",
    },
    {
      id: 3,
      image: "/src/assets/images/1c.png",
      category: "NUOVA STAZIONE RADIO",
      title: "La colonna sonora della tua vita",
    },
  ];

  return (
    <section className="hero-section">
      <h1 className="hero-title">Novità</h1>

      <div className="hero-carousel">
        {/* Track carousel scrollabile */}
        <div className="carousel-container">
          <div className="carousel-slides">
            {banners.map((banner) => (
              <div key={banner.id} className="hero-card">
                <div className="card-text">
                  <p className="card-category">{banner.category}</p>
                  <h2 className="card-title">{banner.title}</h2>
                </div>
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="card-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
