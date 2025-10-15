import { useState } from "react";

function CartePhoto({ photo, onDelete }) {
  //compteur de likes
  const [likes, setLikes] = useState(0);

  return (
    <div className="photo-card">
      <img src={photo.url} alt={photo.title} />
      <div className="content">
        <h2>{photo.title}</h2>
        <div className="buttons">
          <button className="like-btn" onClick={() => setLikes(likes + 1)}>
            J'aime {likes}
          </button>
          <button className="delete-btn" onClick={() => onDelete(photo.id)}>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
export default CartePhoto;
