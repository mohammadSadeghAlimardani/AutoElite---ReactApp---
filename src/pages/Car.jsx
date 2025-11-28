import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useLoaderData } from "react-router-dom";
import Loading from "../components/Loading";

const singleCarURL = "https://6927530726e7e41498fddf69.mockapi.io/cars?id=";

export const loader = async ({ params }) => {
    const { id } = params;
    return { id };
};

const Car = () => {
    const { id } = useLoaderData();

    const { data: carInfo, isPending } = useQuery({
        queryKey: ["car", id],
        queryFn: async () => {
            const response = await axios.get(`${singleCarURL}${id}`);
            const carInfo = response.data[0];
            return carInfo;
        },
    });

    if (isPending) {
        return (
            <div
                style={{
                    width: "100%",
                    height: "100vh",
                    display: "grid",
                    placeItems: "center",
                }}
            >
                <Loading />
            </div>
        );
    }

    const { image, colors, fuelType, price, name, year, make } = carInfo;
    const formattedPrice = new Intl.NumberFormat().format(price);

    const weight = carInfo.dimensions.curbWeight;
    const power = carInfo.engine.power;
    const zeroTo100 = carInfo.performance["0to100"];
    const topSpeed = carInfo.performance.topSpeed;

    return (
        <div className="car">
            <div className="section-center car-center column column-2">
                <img src={image} alt={name} />
                <section>
                    <h2>{name}</h2>
                    <h3>${formattedPrice}</h3>
                    <div>
                        <span>make : </span>
                        <p>{make}</p>
                    </div>
                    <div>
                        <span>year : </span>
                        <p>{year}</p>
                    </div>
                    <div>
                        <span>fuelType : </span>
                        <p>{fuelType}</p>
                    </div>
                    <div>
                        <span>power : </span>
                        <p>{power}</p>
                    </div>
                    <div>
                        <span>0 to 100 : </span>
                        <p>{zeroTo100}</p>
                    </div>
                    <div>
                        <span>topSpeed : </span>
                        <p>{topSpeed}</p>
                    </div>
                    <div>
                        <span>weight : </span>
                        <p>{weight}</p>
                    </div>
                    <div>
                        <span>colors : </span>
                        <ul>
                            {colors.map((color) => {
                                return (
                                    <li
                                        key={color}
                                        style={{
                                            backgroundColor: color,
                                        }}
                                    ></li>
                                );
                            })}
                        </ul>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Car;
