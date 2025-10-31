import FeaturedCarCard from "./FeaturedCarCard";
import Loading from "./Loading";

const FeaturedCars = ({ featuredCars, isPending }) => {
    if (isPending) {
        return (
            <div className="featured-cars">
                <div className="section-center featured-cars-center">
                    <Loading />
                </div>
            </div>
        );
    }
    return (
        <div className="featured-cars">
            <div className="section-center featured-cars-center">
                <section className="featured-cars-content column column-3">
                    {featuredCars?.map((featuredCar) => {
                        return (
                            <FeaturedCarCard
                                {...featuredCar}
                                key={featuredCar.id}
                            />
                        );
                    })}
                </section>
            </div>
        </div>
    );
};

export default FeaturedCars;
