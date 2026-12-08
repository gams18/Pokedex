const colors = {
    hp: "#22c55e",
    attack: "#ef4444",
    defense: "#f59e0b",
    "special-attack": "#a855f7",
    "special-defense": "#3b82f6",
    speed: "#ec4899"
};

const StatBar = ({ name, value }) => {
    return (
        <div className="mb-4">

            <div className="flex justify-between mb-2">
                <span className="capitalize text-slate-300">
                    {name.replaceAll("-", " ")}
                </span>

                <span className="font-bold">
                    {value}
                </span>
            </div>

            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full"
                    style={{
                        width: `${Math.min(value / 255 * 100, 100)}%`,
                        backgroundColor: colors[name] || "#64748b"
                    }}
                />
            </div>

        </div>
    );
};

export default StatBar;