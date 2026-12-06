function InterestCard () {
    const title = "My interests";
    const description = "This is a brief description of some of my hobbies.";
    const emoji = " 🏔️🧗✈️🍲 ";

    return (
        <div className="interest-card">
            <span style = { { fontSize: "48px" } }>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default InterestCard;