
const API_KEY = window.OMDB_API_KEY;
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");

// Search movies
async function searchMovies() {
    const movieName = searchInput.value.trim();

    if (movieName === "") {
        movieContainer.textContent = "Please enter a movie name!";
        return;
    }

    movieContainer.textContent = "Loading movies...";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`
        );

        const data = await response.json();

        movieContainer.innerHTML = "";

        if (data.Response === "False") {
            movieContainer.textContent = "Movie not found!";
            return;
        }

        data.Search.forEach(movie => {
            const movieCard = document.createElement("div");
            movieCard.classList.add("movie-card");

            const poster = document.createElement("img");
            poster.src = movie.Poster !== "N/A"
                ? movie.Poster
                : "";
            poster.alt = movie.Title;

            const title = document.createElement("h3");
            title.textContent = movie.Title;

            const year = document.createElement("p");
            year.textContent = "Year: " + movie.Year;

            movieCard.append(poster, title, year);
            movieContainer.appendChild(movieCard);
        });

    } catch (error) {
        movieContainer.textContent = "Something went wrong. Please try again.";
        console.error(error);
    }
}

// Search button click
searchBtn.addEventListener("click", searchMovies);

// Search using Enter key
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchMovies();
    }
});
