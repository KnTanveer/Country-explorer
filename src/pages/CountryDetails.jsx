import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const CountryDetails = () => {
    const { name } = useParams();
    const [country, setCountry] = useState(null);
    console.log(country);
    useEffect(() => {
        axios
            .get(
                `https://restcountries.com/v3.1/name/${name}?fullText=true&fields=name,flags,region,capital,population,subregion,languages,currencies`
            )
            .then((res) => setCountry(res.data[0]))
            .catch((err) => console.error(err));
    }, [name]);

    if (!country) {
        return (
            <div className="flex justify-center my-10">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <Link to="/" className="btn btn-outline mb-6">
                ← Back
            </Link>
            <div className="flex flex-col md:flex-row gap-10 items-start">
                <img
                    src={country.flags.svg}
                    alt={country.name.common}
                    className="w-full md:w-1/2 rounded-lg shadow-lg"
                />
                <div>
                    <h1 className="text-4xl font-bold mb-4">{country.name.common}</h1>
                    <div className="space-y-2">
                        <p>
                            <strong>Official Name:</strong> {country.name.official}
                        </p>
                        <p>
                            <strong>Population:</strong> {country.population.toLocaleString()}
                        </p>
                        <p>
                            <strong>Region:</strong> {country.region}
                        </p>
                        <p>
                            <strong>Subregion:</strong> {country.subregion}
                        </p>
                        <p>
                            <strong>Capital:</strong> {country.capital?.join(", ")}
                        </p>
                        <p>
                            <strong>Languages:</strong>{" "}
                            {country.languages
                                ? Object.values(country.languages).join(", ")
                                : "No data available"}
                        </p>
                        <p>
                            <strong>Currencies:</strong>{" "}
                            {country.currencies
                                ? Object.values(country.currencies)
                                    .map((cur) => cur.name)
                                    .join(", ")
                                : "No data available"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CountryDetails;