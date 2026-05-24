import { Link, useLocation } from "react-router-dom";

const CountryCard = ({ country }) => {
    const location = useLocation();

    const handleClick = () => {
        sessionStorage.setItem("homeScroll", String(window.scrollY || 0));
        sessionStorage.setItem("homePath", location.pathname);
    };

    return (
        <div className="card w-86 bg-base-100 shadow-xl hover:shadow-2xl">
            <figure>
                <img
                    src={country.flags.svg}
                    alt={country.name.common}
                    className="h-44 w-full object-contain"
                />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg font-bold">{country.name.common}</h2>
                <p>Population: {country.population.toLocaleString()}</p>
                <p>Region: {country.region}</p>
                <p>Capital: {country.capital?.[0]}</p>
                <div className="card-actions justify-end">
                    <Link to={`/country/${country.name.common}`}>
                        <button onClick={handleClick} className="btn btn-primary btn-sm">
                            Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CountryCard;