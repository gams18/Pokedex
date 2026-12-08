import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import PokemonDetail from "./pages/PokemonDetail";

const Router = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
    )
}

export default Router;