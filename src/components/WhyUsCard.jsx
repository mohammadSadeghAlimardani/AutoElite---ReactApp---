const WhyUsCard = (props) => {
    const { id, icon, title, description } = props;

    return (
        <article className="whyUs-card">
            {icon}
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
};

export default WhyUsCard;
