import { useState, useEffect } from "react";
import { getCharacters } from "../services/api";

interface Info {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
  url: string;
  created: string;
}

interface CharactersResponse {
  info: Info;
  results: Character[];
}

export const useCharacters = (page: number) => {
  const [data, setData] = useState<CharactersResponse>({
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const response = await getCharacters(page);
        setData(response);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [page]);

  return { data, loading, error };
};
