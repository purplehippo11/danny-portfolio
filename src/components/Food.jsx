function Food () {
    const food1 = "Mango Chicken";
    const food2 = "Pad Thai";
    const food3 = "Sushi";

    return (
        <div>
            <h2>My favorite foods:</h2>
            <ul>
                <li>Mango</li>
                <li>{food1}</li>
                <li>{food2}</li>
                <li>{food3}</li>
                <li>Peach Cobbler</li>
            </ul>
        </div>
    );
}

export default Food;