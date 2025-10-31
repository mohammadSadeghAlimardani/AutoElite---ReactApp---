const HelpCard = (props) => {
    const { icon, title, text } = props;
    return (
        <article className="help-card">
            {icon}
            <h3>{title}</h3>
            <p>{text}</p>
        </article>
    );
};

export default HelpCard;
