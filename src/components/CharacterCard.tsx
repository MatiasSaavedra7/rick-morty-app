export function CharacterCard({ data }: { data: any }) {
  return (
    <>
      {data.map((item: any) => (
        <article key={item.id} className="character-card">
          <div className="card-image">
            <img src={item.image} alt={item.name} />
          </div>
          <div className="card-content">
            <h2>{item.name}</h2>
            <dl>
              <dt>Species</dt>
              <dd>{item.species}</dd>
              <dt>Status</dt>
              <dd>{item.status}</dd>
              <dt>Gender</dt>
              <dd>{item.gender}</dd>
              <dt>Origin</dt>
              <dd>{item.origin.name}</dd>
              <dt>Location</dt>
              <dd>{item.location.name}</dd>
            </dl>
          </div>
        </article>
      ))}
    </>
  );
}
