import React, { useEffect, useState } from "react";
import { fetchImages } from "../services/api";
import "./PixabayGallery.css";

const PixabayGallery = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("nature");
  const [page, setPage] = useState(1);
  const [totalHits, setTotalHits] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState("desc"); // tri croissant/décroissant

  const PER_PAGE = 20;

  const loadImages = async () => {
    setLoading(true);
    const data = await fetchImages(query, page, PER_PAGE);
    let fetchedImages = data.hits || [];

    // tri selon le nombre de likes
    fetchedImages.sort((a, b) =>
      sortOrder === "asc" ? a.likes - b.likes : b.likes - a.likes
    );

    setImages(fetchedImages);
    setTotalHits(data.totalHits || 0);
    setLoading(false);
  };

  useEffect(() => {
    loadImages();
    // eslint-disable-next-line
  }, [page, sortOrder]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    loadImages();
  };

  const totalPages = Math.ceil(totalHits / PER_PAGE);

  return (
    <div className="gallery-container">
      <header className="header">
        <h1 className="title">🛍️ Galerie d’images Pixabay</h1>
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Chercher une image..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Rechercher</button>
        </form>

        {/* Menu déroulant de tri */}
        <div className="sort-menu">
          <label htmlFor="sortOrder">Trier par likes :</label>
          <select
            id="sortOrder"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="desc">Décroissant 🔽</option>
            <option value="asc">Croissant 🔼</option>
          </select>
        </div>
      </header>

      {loading ? (
        <p className="loading">Chargement des images...</p>
      ) : (
        <div className="image-grid">
          {images.map((img) => (
            <div key={img.id} className="image-card">
              <div className="image-wrapper">
                <img src={img.webformatURL} alt={img.tags} />
                <div className="image-info">
                  ❤️ {img.likes.toLocaleString()} likes
                </div>
              </div>
              <div className="image-title">{img.tags}</div>
            </div>
          ))}
        </div>
      )}

      <div className="pagination">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          ◀ Précédent
        </button>
        <span>
          Page {page} / {totalPages || 1}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Suivant ▶
        </button>
      </div>
    </div>
  );
};

export default PixabayGallery;
