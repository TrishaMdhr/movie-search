
module.exports = async (req, res) => {
    const title = req.query.title;

    if (!title) {
        return res.status(400).json({
            Response: "False",
            Error: "Please enter a movie name"
        });
    }

    if (!process.env.OMDB_API_KEY) {
        return res.status(500).json({
            Response: "False",
            Error: "API key is not configured"
        });
    }

    try {
        const url = new URL("https://www.omdbapi.com/");
        url.searchParams.set("apikey", process.env.OMDB_API_KEY);
        url.searchParams.set("s", title);

        const response = await fetch(url);
        const data = await response.json();

        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({
            Response: "False",
            Error: "Movie service error"
        });
    }
};
