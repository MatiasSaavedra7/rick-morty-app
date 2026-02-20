import { CharacterCard } from "./CharacterCard";

interface CharacterGridProps {
  data: any;
  loading: boolean;
  error: string | null;
}

export function CharacterGrid({ data, loading, error }: CharacterGridProps) {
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
