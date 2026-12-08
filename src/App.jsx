import { HashRouter } from "react-router";

import Router from "./Router";

function App() {
    return (
        <HashRouter>
            <div className="min-h-screen bg-slate-950 text-white">
                <Router />
            </div>
        </HashRouter>
    )
}

export default App;