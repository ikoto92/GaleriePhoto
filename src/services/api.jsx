// src/services/api.js
const API_KEY = "52757870-dfd3e3aca62dc215b16088337";
const BASE_URL = "https://pixabay.com/api/";

export const fetchImages = async (query = "nature", page = 1, perPage = 20) => {
  try {
    const response = await fetch(
      `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(
        query
      )}&image_type=photo&orientation=horizontal&per_page=${perPage}&page=${page}`
    );
    if (!response.ok) throw new Error("Erreur API Pixabay");
    return await response.json();
  } catch (error) {
    console.error(error);
    return { hits: [] };
  }
};
