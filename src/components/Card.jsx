import { Link } from "react-router";

const PokemonCard = ({ pokemon }) => {

    const id = pokemon.url.split("/").filter(Boolean).pop();

    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    return (
        <Link
            to={`/pokemon/${id}`}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-red-500 hover:bg-slate-800 transition-all"
        >
            <span className="text-slate-400 text-sm">
                #{id.padStart(3, "0")}
            </span>

            <img
                src={image}
                alt={pokemon.name}
                className="w-36 h-36 object-contain mx-auto"
                loading="lazy"
            />

            <h2 className="text-xl font-bold capitalize text-center mt-3">
                {pokemon.name}
            </h2>
        </Link>
    );
};

export default PokemonCard;