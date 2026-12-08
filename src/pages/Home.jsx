import { useEffect, useState } from "react";
import { getPokemons } from "../store";
import PokemonCard from "../components/Card";

const Home = () => {

    const [pokemons, setPokemons] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getPokemons()
            .then(data => setPokemons(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    const filteredPokemons = pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="max-w-7xl mx-auto p-6 md:p-10">

            <h1 className="text-5xl font-bold text-red-500">
                Pokédex
            </h1>

            <p className="text-slate-400 mt-2">
                Explora el mundo Pokémon
            </p>

            <input
                type="text"
                placeholder="Buscar Pokémon..."
                value={search}
                onChange={event => setSearch(event.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 my-8 outline-none focus:border-red-500"
            />

            {loading && <p>Cargando Pokémon...</p>}

            {error && <p className="text-red-500">{error}</p>}

            {!loading && !error && filteredPokemons.length === 0 && (
                <p>No se encontraron Pokémon.</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">

                {filteredPokemons.map(pokemon => (
                    <PokemonCard
                        key={pokemon.name}
                        pokemon={pokemon}
                    />
                ))}

            </div>

        </main>
    );
};

export default Home;