import { useState, useEffect } from "react";
import { getCharacters } from "../services/api";

export const useCharacters = (page: number) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const response = await getCharacters(page);
        setData(response.results);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    } 

    fetchAll();
  }, [page]);

  return { data, loading, error};
}