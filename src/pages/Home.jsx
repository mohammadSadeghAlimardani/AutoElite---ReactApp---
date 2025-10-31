import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import axios from "axios";
import Hero from "../components/Hero";
import SearchForm from "../components/SearchForm";
import FeaturedCars from "../components/FeaturedCars";
import FAQ from "../components/FAQ";
import WhyUs from "../components/WhyUs";
import Footer from "../components/Footer";

const searchCarsURL = "https://6902ead4d0f10a340b21d927.mockapi.io/cars?name=";

const Home = () => {
    const [searchTerm, setSearchTerm] = useState("tesla");

    const handleSearchForm = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const value = formData.get("search");
        setSearchTerm(value);
    };

    const { data: cars, isPending } = useQuery({
        queryKey: ["searchCar", searchTerm],
        queryFn: async () => {
            const response = await axios.get(`${searchCarsURL}${searchTerm}`);
            return response.data;
        },
    });

    return (
        <>
            <Hero />
            <SearchForm
                handleSearchForm={handleSearchForm}
                searchTerm={searchTerm}
            />
            <FeaturedCars featuredCars={cars} isPending={isPending} />
            <WhyUs />
            <FAQ />
            <Footer />
        </>
    );
};

export default Home;
