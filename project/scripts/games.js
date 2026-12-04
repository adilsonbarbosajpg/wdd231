
import "./main.js";

const gamesContainer = document.querySelector("#games-list");
const statusMessage = document.querySelector("#games-status");

const searchInput = document.querySelector("#game-search");
const genreSelect = document.querySelector("#genre-filter");
const favoritesOnly = document.querySelector("#favorites-only");

const gameDialog = document.querySelector("#game-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogDetails = document.querySelector("#dialog-details");
const closeDialog = document.querySelector("#close-dialog");

let allGames = [];

const STORAGE_KEY = "gaming-zone-favorites";

// Get saved favorites from Local Storage.
function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        return [];
    }
}

// Save favorites in Local Storage.
function saveFavorites(favorites) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
    );
}

// Generate the game cards.
function renderGames(games) {
    gamesContainer.innerHTML = "";

    if (games.length === 0) {
        gamesContainer.textContent =
            "No games match your filters.";
        return;
    }

    const favorites = getFavorites();

    games.forEach((game) => {
        const isFavorite = favorites.includes(game.id);

        const article = document.createElement("article");
        article.className = "card";

        article.innerHTML = `
            <h3>${game.name}</h3>

            <p><strong>Genre:</strong> ${game.genre}</p>

            <p><strong>Platform:</strong> ${game.platform}</p>

            <p><strong>Type:</strong> ${game.rating}</p>

            <div class="card-actions">
                <button type="button" class="details-button">
                    Details
                </button>

                <button type="button"
                    class="favorite-button button-secondary">
                    ${isFavorite ? "Remove favorite" : "Add favorite"}
                </button>
            </div>
        `;

        // Open the modal.
        article.querySelector(".details-button")
            .addEventListener("click", () => {
                dialogTitle.textContent = game.name;

                dialogDescription.textContent =
                    game.description;

                dialogDetails.textContent =
                    `${game.genre} | ${game.platform} | ${game.rating}`;

                gameDialog.showModal();
            });

        // Add or remove favorites.
        article.querySelector(".favorite-button")
            .addEventListener("click", () => {
                const currentFavorites = getFavorites();

                const updatedFavorites =
                    currentFavorites.includes(game.id)
                        ? currentFavorites.filter(
                            (id) => id !== game.id
                        )
                        : [...currentFavorites, game.id];

                saveFavorites(updatedFavorites);

                applyFilters();
            });

        gamesContainer.append(article);
    });
}

// Apply search and filters.
function applyFilters() {
    const searchTerm =
        searchInput.value.trim().toLowerCase();

    const selectedGenre = genreSelect.value;

    const favoriteIds = getFavorites();

    const filteredGames = allGames.filter((game) => {
        const matchesSearch =
            game.name.toLowerCase().includes(searchTerm);

        const matchesGenre =
            selectedGenre === "all" ||
            game.genre === selectedGenre;

        const matchesFavorites =
            !favoritesOnly.checked ||
            favoriteIds.includes(game.id);

        return matchesSearch &&
            matchesGenre &&
            matchesFavorites;
    });

    renderGames(filteredGames);

    statusMessage.textContent =
        `Showing ${filteredGames.length} of ${allGames.length} games.`;
}

// Fetch the JSON data.
async function loadGames() {
    try {
        statusMessage.textContent = "Loading games...";

        const response = await fetch("games.json");

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status}`
            );
        }

        allGames = await response.json();

        // Generate genre options from the data.
        const genres = [
            ...new Set(allGames.map((game) => game.genre))
        ];

        genres.forEach((genre) => {
            const option = document.createElement("option");

            option.value = genre;
            option.textContent = genre;

            genreSelect.append(option);
        });

        applyFilters();

    } catch (error) {
        statusMessage.textContent =
            "Games could not be loaded. Please try again later.";

        console.error("Error loading games:", error);
    }
}

// Event listeners.
searchInput.addEventListener("input", applyFilters);

genreSelect.addEventListener("change", applyFilters);

favoritesOnly.addEventListener("change", applyFilters);

closeDialog.addEventListener("click", () => {
    gameDialog.close();
});

// Start the application.
loadGames();
