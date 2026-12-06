function AboutMeCard () {
    const title = "About Me";
    const description = "These are some fun facts about me.";
    const emoji = " I love to travel, hike, and try new foods! I can recite the alhpabet backwards.";

    return (
        <div className="about-me-card">
            <span style = { { fontSize: "48px" } }>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default AboutMeCard;