import { questions } from "../data";
import Question from "./Question";

const FAQ = () => {
    return (
        <div className="FAQ">
            <div className="section-center FAQ-center">
                <h2 className="section-title">FAQ</h2>
                {questions.map((question) => {
                    return <Question key={question.id} {...question} />;
                })}
            </div>
        </div>
    );
};

export default FAQ;
