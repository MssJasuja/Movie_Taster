console.log("Welcome to Movie Holic!");

// =======================
// SELECT ELEMENTS
// =======================
const searchInput = document.getElementById("search");
const categoryButtons = document.querySelectorAll(".category-button");
const navLinks = document.querySelectorAll("nav a");
const movieContainer = document.querySelector(".movie-container");

// =======================
// API KEY
// =======================
const API_KEY = "fda87133";

// =======================
// FAVORITES STORAGE
// =======================
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// =======================
// RANDOM SEARCH TERMS
// =======================
const randomSearches = ["batman", "avengers", "spider", "love", "war", "king", "dark", "future"];

// =======================
// GET RANDOM WORD
// =======================
function getRandomSearch() {
    return randomSearches[Math.floor(Math.random() * randomSearches.length)];
}

// =======================
// FETCH MOVIES
// =======================
async function getMovies(searchTerm) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Search) {
            showMovies(data.Search);
        } else {
            movieContainer.innerHTML = "<h2>No movies found 😢</h2>";
        }
    } catch (error) {
        console.error("Error fetching movies:", error);
    }
}

// =======================
// DISPLAY MOVIES
// =======================
function showMovies(movies) {
    movieContainer.innerHTML = "";

    movies.forEach(movie => {
        const movieEl = document.createElement("div");
        movieEl.classList.add("movie-card");

        movieEl.innerHTML = `
            <div class="poster-container">
                <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}">

                <div class="overlay">
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>

                    <div class="hover-buttons">
                        <button onclick="openMovie('${movie.imdbID}')">▶</button>
                        <button onclick="addToFavorites('${movie.imdbID}', '${movie.Title}')">❤️</button>
                        <button onclick="playTrailer('${movie.Title}')">🎬</button>
                    </div>
                </div>
            </div>
        `;

        movieContainer.appendChild(movieEl);
    });
}

// =======================
// OPEN MOVIE
// =======================
function openMovie(id) {
    window.open(`https://www.imdb.com/title/${id}`, "_blank");
}

// =======================
// ADD TO FAVORITES
// =======================
function addToFavorites(id, title) {
    if (!favorites.find(fav => fav.id === id)) {
        favorites.push({ id, title });
        localStorage.setItem("favorites", JSON.stringify(favorites));
        alert(title + " added to favorites ❤️");
    } else {
        alert("Already in favorites!");
    }
}

// =======================
// SHOW FAVORITES
// =======================
function showFavorites() {
    movieContainer.innerHTML = "<h2 style='color:white;'>❤️ Your Favorites</h2>";

    if (favorites.length === 0) {
        movieContainer.innerHTML += "<p style='color:white;'>No favorites yet 😢</p>";
        return;
    }

    favorites.forEach(fav => {
        const movieEl = document.createElement("div");
        movieEl.classList.add("movie-card");

        movieEl.innerHTML = `
            <div class="poster-container">
                <img src="${fav.poster !== "N/A" ? fav.poster : "https://via.placeholder.com/300x450"}">

                <div class="overlay">
                    <h3>${fav.title}</h3>

                    <div class="hover-buttons">
                        <button onclick="openMovie('${fav.id}')">▶</button>
                        <button onclick="removeFromFavorites('${fav.id}')">❌</button>
                    </div>
                </div>
            </div>
        `;

        movieContainer.appendChild(movieEl);
    });
}

// =======================
// PLAY TRAILER
// =======================
function playTrailer(title) {
    const query = title + " trailer";
    window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
}

// =======================
// SEARCH FUNCTION
// =======================
searchInput.addEventListener("keyup", function () {
    const searchValue = searchInput.value.trim();

    if (searchValue.length > 1) {
        getMovies(searchValue);
    } else if (searchValue.length === 0) {
        getMovies(getRandomSearch());
    }
});

// =======================
// CATEGORY BUTTONS
// =======================
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const genre = button.getAttribute("data-genre");
        getMovies(genre);
    });
});

// =======================
// NAVIGATION BUTTONS
// =======================
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const type = link.getAttribute("data-nav");

        if (type === "home") {
            getMovies(getRandomSearch());
        }

        else if (type === "genres") {
            alert("Use the genre buttons below 🎬");
        }

        else if (type === "top") {
            showTopRated();
        }

        else if (type === "upcoming") {
            showUpcoming();
        }

        else if (type === "favorites") {
            showFavorites();
        }

        else if (type === "contact") {
            showContact();
        }
    });
});

// =======================
// TOP RATED
// =======================
function showTopRated() {
    movieContainer.innerHTML = "<h2>⭐ Top Rated Movies</h2>";

    const topMovies = ["inception", "dark knight", "interstellar", "avengers", "joker"];

    topMovies.forEach(movie => {
        getMovies(movie);
    });
}

// =======================
// UPCOMING
// =======================
function showUpcoming() {
    movieContainer.innerHTML = "<h2>🎬 Upcoming Movies</h2>";

    const upcoming = ["avatar", "dune", "batman", "spider man"];

    upcoming.forEach(movie => {
        getMovies(movie);
    });
}

// =======================
// CONTACT
// =======================
function showContact() {
    movieContainer.innerHTML = `
        <div style="padding:20px; color:black; text-align:center;">
            <h2>📞 Contact Us</h2>
            <p>Email: movieholic@email.com</p>
            <p>Phone: +1234567890</p>
            <p>Follow us on social media </p>
        </div>
    `;
}

// =======================
// INITIAL LOAD
// =======================
getMovies(getRandomSearch());