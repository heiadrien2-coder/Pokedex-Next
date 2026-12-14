type Pokemon = {
  id: number;
  name: string;
  image: string;
};

type PokemonListItem = {
  name: string;
  url: string;
};

async function getPokemons(): Promise<Pokemon[]> {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");

  if (!res.ok) {
    throw new Error("Oupsss !Impossible de charger les Pokémon");
  }

  const data: { results: PokemonListItem[] } = await res.json();

    return data.results.map((pokemon) => {
    const id = Number(pokemon.url.split("/").filter(Boolean).pop());
    return {
      id,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };   // ← ferme le "return {"
  });    // ← ferme le "map("
}        // ← ferme la fonction getPokemons
export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main className="container">
      <header className="header">
        <p className="eyebrow">Catalogue · Génération I</p>
        <h1>Pokédex</h1>
        <p className="count">{pokemons.length} spécimens répertoriés</p>
      </header>

      <ul className="grid">
        {pokemons.map((pokemon) => (
          <li key={pokemon.id} className="card">
            <span className="number">N° {String(pokemon.id).padStart(3, "0")}</span>
            <div className="frame">
              <img
                src={pokemon.image}
                alt={pokemon.name}
                width={112}
                height={112}
                loading="lazy"
              />
            </div>
            <h2>{pokemon.name}</h2>
          </li>
        ))}
      </ul>
    </main>
  );
}