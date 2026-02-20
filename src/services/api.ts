const BASE_URL = "https://rickandmortyapi.com/api";

export const getCharacters = async (page: number = 1): Promise<any> => {
  const response = await fetch(`${BASE_URL}/character?page=${page}`);

  if (!response.ok) {
    throw new Error("Error en la peticion.");
  }

  return await response.json();
};
