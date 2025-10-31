import { helpItems } from "../data";
import HelpCard from "./HelpCard";

const Help = () => {
    return (
        <div className="help">
            <div className="section-center help-center">
                <h2 className="section-title">let us help</h2>
                <div className="help-content column column-4">
                    {helpItems.map((item) => {
                        return <HelpCard key={item.id} {...item} />;
                    })}
                </div>
            </div>
        </div>
    );
};

export default Help;
