import { CharacterCard } from "./CharacterCard";
import { useCharacters } from "../hooks/useCharacters";

export function CharacterGrid({ page }: { page: number }) {

  const { data, loading, error } = useCharacters(page);


  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <section className="characters-grid">
        <CharacterCard data={data} />
      </section>
    </>
  );
}
