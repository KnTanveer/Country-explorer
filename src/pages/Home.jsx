import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import axios from "axios";
import CountryCard from "../components/CountryCard";

const Home = () => {
    const [countries, setCountries] = useState([]);
    const [searchTerm, setSearchTerm] = useState(
        localStorage.getItem("searchTerm") || ""
    );
    const [region, setRegion] = useState(localStorage.getItem("region") || "");

    useEffect(() => {
        axios
            .get(
                "https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population,cca3"
            )
            .then((res) => setCountries(res.data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        const saved = sessionStorage.getItem("homeScroll");
        if (saved !== null) {
            const scrollY = parseInt(saved, 10) || 0;
            const timeout = setTimeout(() => {
                window.scrollTo({ top: scrollY, behavior: "smooth"});
                sessionStorage.removeItem("homeScroll");
                sessionStorage.removeItem("homePath");
            }, 50);
            return () => clearTimeout(timeout);
        }
    }, [countries.length]);

    useEffect(() => {
        localStorage.setItem("region", region);
        localStorage.setItem("searchTerm", searchTerm);
    }, [searchTerm, region]);

    const filteredCountries = countries.filter((country) => {
        return (
            country.name.common.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (region ? country.region === region : true)
        );
    });

    return (
        <div className="container mx-auto p-4">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <FilterSelect region={region} setRegion={setRegion} />
            </div>
            <div className="flex flex-wrap justify-center gap-6">
                {filteredCountries.map((country) => (
                    <CountryCard key={country.cca3} country={country} />
                ))}
            </div>
        </div>
    );
};

export default Home;