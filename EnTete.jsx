import React from "react";
import "./App.css";

function EnTete({ categories, selectedCategory, onFilter }) {
  return (
    <header>
      <h1>Galerie Photo</h1>
      <div className="header-buttons">
        <button
          className={selectedCategory === "All" ? "active" : ""} // Classe active si sélectionné
          onClick={() => onFilter("All")} // Change la catégorie sélectionnée
        >
          Toutes les images
        </button>

        {/* Boucle sur les catégories pour créer un bouton par catégorie */}
        {categories.map((cat) => (
          <button
            key={cat} // Clé unique pour React
            className={selectedCategory === cat ? "active" : ""} // Active si catégorie sélectionnée
            onClick={() => onFilter(cat)} // Change la catégorie
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
}
export default EnTete;
