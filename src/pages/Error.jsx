import { Link, useRouteError } from "react-router-dom";
import notFound_img from "../assets/images/not-found.svg";
import networkError_img from "../assets/images/network-error.svg";

const Error = () => {
    const error = useRouteError();
    if (error.status === 404) {
        return (
            <div className="error">
                <div className="section-center error-center">
                    <img src={notFound_img} alt="404" />
                    <div>
                        <Link to="/">Back Home</Link>
                    </div>
                </div>
            </div>
        );
    }
    return <div>Error</div>;
};

export default Error;
