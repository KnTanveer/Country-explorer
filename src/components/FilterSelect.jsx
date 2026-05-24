const FilterSelect = ({ region, setRegion }) => {
    const regions = ["Africa", "Americas", "Asia", "Europe", "Ocenia"];

    return (
        <select className="select select-success w-full md:w-60 shadow-sm"
            value={region} onChange={(e) => setRegion(e.target.value)}
        >
            <option value="">All (region)</option>
            {regions.map((reg) => (
                <option key={reg} value={reg}>
                    {reg}
                </option>
            ))}
        </select>
    )
}

export default FilterSelect