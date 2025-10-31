import { useState } from "react";
import { FaChevronUp } from "react-icons/fa";

const Question = (props) => {
    const { answerText, questionText } = props;
    const [showAnswer, setShowAnswer] = useState(false);

    return (
        <article className="question">
            <header>
                <h3>{questionText}</h3>
                <button
                    onClick={(event) => setShowAnswer(!showAnswer)}
                    className={showAnswer ? "link show-answer" : "link"}
                >
                    <FaChevronUp />
                </button>
            </header>
            <p className={showAnswer ? "fade-down" : ""}>
                {showAnswer ? answerText : ""}
            </p>
        </article>
    );
};

export default Question;
