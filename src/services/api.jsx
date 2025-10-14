const API_KEY = "52757870-dfd3e3aca62dc215b16088337";
const BASE_URL = "https://pixabay.com/api/";

export const fetchImages = async (query = "t-shirt", perPage = 12) => {
  try {
    const response = await fetch(
      `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(
        query
      )}&image_type=photo&per_page=${perPage}`
    );

    if (!response.ok) throw new Error("Erreur réseau : " + response.status);

    const data = await response.json();
    return data.hits || [];
  } catch (error) {
    console.error("Erreur API Pixabay :", error);
    return [];
  }
};
