import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { getPokemon } from "../store";

import TypeBadge from "../components/TypeBadge";
import StatBar from "../components/StatBar";

const PokemonDetail = () => {

    const { id } = useParams();
    const [pokemon, setPokemon] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        setPokemon(null);
        setError("");

        let active = true;

        getPokemon(id)
            .then(data => {
                if (active) setPokemon(data);
            })
            .catch(error => {
                if (active) setError(error.message);
            });

        window.scrollTo(0, 0);

        return () => {
            active = false;
        };
    }, [id]);

    if (error) {
        return (
            <main className="p-8">
                <Link to="/" className="text-red-400">
                    Volver al inicio
                </Link>
                <p className="mt-5 text-red-500">{error}</p>
            </main>
        );
    }

    if (!pokemon) {
        return (
            <p className="p-8 text-center text-slate-400">
                Cargando Pokémon...
            </p>
        );
    }

    return (
        <main className="max-w-7xl mx-auto p-5 md:p-10">

            {/* Navigation */}

            <div className="flex justify-between items-center mb-8">

                <Link
                    to="/"
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition"
                >
                    <FaArrowLeft />
                    Volver al catálogo
                </Link>

                <span className="text-red-500 font-bold tracking-widest">
                    POKÉDEX
                </span>

            </div>

            {/* Main panel */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Pokemon image */}

                <section className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 overflow-hidden">

                    <span className="absolute top-5 left-8 text-7xl font-black text-slate-800">
                        #{String(pokemon.id).padStart(3, "0")}
                    </span>

                    <div className="absolute w-64 h-64 bg-red-500/15 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    </div>

                    <img
                        src={pokemon.sprites.other["official-artwork"].front_default}
                        alt={pokemon.name}
                        className="relative w-full max-w-96 mx-auto object-contain mt-8"
                    />

                    <div className="relative text-center">

                        <h1 className="text-4xl md:text-5xl font-black capitalize">
                            {pokemon.name}
                        </h1>

                        <div className="flex flex-wrap justify-center gap-3 mt-5">

                            {pokemon.types.map(item => (
                                <TypeBadge
                                    key={item.type.name}
                                    type={item.type.name}
                                />
                            ))}

                        </div>

                    </div>

                </section>

                {/* Pokemon information */}

                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8">

                    <p className="text-red-500 text-sm font-semibold tracking-widest uppercase">
                        Información general
                    </p>

                    <h2 className="text-2xl font-bold mt-2 mb-6">
                        Perfil del Pokémon
                    </h2>

                    <div className="grid grid-cols-3 gap-3 mb-8">

                        <div className="bg-slate-800 rounded-xl p-4 text-center">
                            <p className="text-slate-400 text-sm">Altura</p>

                            <p className="text-lg md:text-2xl font-bold mt-2">
                                {pokemon.height / 10} m
                            </p>
                        </div>

                        <div className="bg-slate-800 rounded-xl p-4 text-center">
                            <p className="text-slate-400 text-sm">Peso</p>

                            <p className="text-lg md:text-2xl font-bold mt-2">
                                {pokemon.weight / 10} kg
                            </p>
                        </div>

                        <div className="bg-slate-800 rounded-xl p-4 text-center">
                            <p className="text-slate-400 text-sm">EXP</p>

                            <p className="text-lg md:text-2xl font-bold mt-2">
                                {pokemon.base_experience}
                            </p>
                        </div>

                    </div>

                    {/* Abilities */}

                    <h3 className="text-lg font-bold mb-4">
                        Habilidades
                    </h3>

                    <div className="flex flex-wrap gap-3 mb-8">

                        {pokemon.abilities.map(item => (
                            <span
                                key={item.ability.name}
                                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 capitalize text-sm"
                            >
                                {item.ability.name.replaceAll("-", " ")}
                            </span>
                        ))}

                    </div>

                    {/* Base stats */}

                    <h3 className="text-lg font-bold mb-5">
                        Estadísticas base
                    </h3>

                    {pokemon.stats.map(item => (
                        <StatBar
                            key={item.stat.name}
                            name={item.stat.name}
                            value={item.base_stat}
                        />
                    ))}

                </section>

            </div>

            {/* Previous and next Pokemon */}

            <div className="flex justify-between mt-8 gap-4">

                {pokemon.id > 1 ? (
                    <Link
                        to={`/pokemon/${pokemon.id - 1}`}
                        className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-5 py-3 rounded-xl hover:border-red-500 transition"
                    >
                        <FaArrowLeft />
                        Anterior
                    </Link>
                ) : <div />}

                {pokemon.id < 30 && (
                    <Link
                        to={`/pokemon/${pokemon.id + 1}`}
                        className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-5 py-3 rounded-xl hover:border-red-500 transition"
                    >
                        Siguiente
                        <FaArrowRight />
                    </Link>
                )}

            </div>

            <footer className="text-center text-slate-500 text-sm mt-10">
                Pokédex · Gotta Catch 'Em All! · 2026
            </footer>

        </main>
    );
};

export default PokemonDetail;