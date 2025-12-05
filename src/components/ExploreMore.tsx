import { BsChevronRight } from "react-icons/bs";
import "./ExploreMore.css";

/**
 * ExploreMore: Sezione "Altro da esplorare" con card di categorie
 * Grid responsive con pulsanti navigabili
 */

interface ExploreCategory {
  id: number;
  title: string;
}

const categories: ExploreCategory[] = [
  { id: 1, title: "Esplora per genere" },
  { id: 2, title: "Worldwide" },
  { id: 3, title: "Video musicali" },
  { id: 4, title: "Decenni" },
  { id: 5, title: "Classifiche" },
  { id: 6, title: "Nuovi artisti" },
  { id: 7, title: "Attività e stati d'animo" },
  { id: 8, title: "Audio spaziale" },
  { id: 9, title: "Hit del passato" },
];

const ExploreMore = () => {
  return (
    <section className="explore-more-section">
      <h2 className="section-title">Altro da esplorare</h2>

      <div className="explore-grid">
        {categories.map((category) => (
          <button key={category.id} className="explore-card">
            <span className="explore-title">{category.title}</span>
            <BsChevronRight className="explore-arrow" />
          </button>
        ))}
      </div>
    </section>
  );
};

export default ExploreMore;
