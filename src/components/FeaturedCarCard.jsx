import { Link } from "react-router-dom";
import { TbManualGearbox } from "react-icons/tb";
import { BsFuelPumpFill } from "react-icons/bs";
import { PiSpeedometerBold } from "react-icons/pi";

const FeaturedCarCard = (props) => {
    const { image, name, price, id, fuelType, performance, gearType } = props;

    const formattedPrice = new Intl.NumberFormat().format(price);

    const topSpeed = performance["topSpeed"];

    return (
        <article className="featured-car-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
            <section>
                <div>
                    <PiSpeedometerBold />
                    <h4>{topSpeed}</h4>
                </div>
                <div>
                    <BsFuelPumpFill />
                    <h4>{fuelType}</h4>
                </div>
                <div>
                    <TbManualGearbox />
                    <h4>{gearType}</h4>
                </div>
            </section>
            <ul>
                <Link to={`/car/${id}`} className="btn btn-dark">
                    view details
                </Link>
                <span>${formattedPrice}</span>
            </ul>
        </article>
    );
};

export default FeaturedCarCard;
