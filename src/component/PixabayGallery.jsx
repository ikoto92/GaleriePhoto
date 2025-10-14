import React, { useEffect, useState } from "react";
import { fetchImages } from "../services/api";

const PixabayGallery = () => {
  const [query, setQuery] = useState("nature, flowers, spring, garden, plants,  trees, forest,  landscape,  sunset, sunrise, sea, ocean, beach, mountains");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const getImages = async () => {
    setLoading(true);
    const result = await fetchImages(query, 20);
    setImages(result);
    setLoading(false);
  };

  useEffect(() => {
    getImages();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-10 to-indigo-20 py-10 px-4">
      <div className="max-w-5xl mx-auto text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-80 mb-4">
          🌸 Galerie Pixabay
        </h1>

        {/* Barre de recherche */}
        <div className="flex justify-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une image..."
            className="w-24 sm:w-10 px-4 py-2 border border-gray-30 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-40"
          />
          <button
            onClick={getImages}
            className="bg-indigo-50 hover:bg-indigo-60 text-white px-4 py-2 rounded-lg shadow-md transition duration-20"
          >
            Rechercher
          </button>
        </div>
      </div>

      {/* Chargement */}
      {loading && (
        <p className="text-center text-gray-60 animate-pulse">
          Chargement des images...
        </p>
      )}

      {/* Galerie */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {!loading &&
          images.map((img) => (
            <a
              key={img.id}
              href={img.pageURL}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <img
                src={img.webformatURL}
                alt={img.tags}
                className="w-full h-8 object-cover"
              />
              <div className="p-3">
                <p className="text-sm text-gray-70 truncate">{img.tags}</p>
                <p className="text-xs text-gray-50">by {img.user}</p>
              </div>
            </a>
          ))}
      </div>
    </div>
  );
};

export default PixabayGallery;
