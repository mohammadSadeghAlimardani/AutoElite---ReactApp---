import { whyUsItems } from "../data";
import WhyUsCard from "./WhyUsCard";

const WhyUs = () => {
    return (
        <div className="whyUs">
            <div className="section-center whyUs-center">
                <h2 className="section-title">why us?</h2>
                <div className="whyUs-contnet column column-3">
                    {whyUsItems.map((item) => {
                        return <WhyUsCard key={item.id} {...item} />;
                    })}
                </div>
            </div>
        </div>
    );
};

export default WhyUs;
