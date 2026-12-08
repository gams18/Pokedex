const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const getPokemons = async () => {
    const response = await fetch(`${API_URL}?limit=30`);

    if (!response.ok) {
        throw new Error("Error al obtener los Pokémon");
    }

    const data = await response.json();
    return data.results;
};

export const getPokemon = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Pokémon no encontrado");
    }

    return await response.json();
};