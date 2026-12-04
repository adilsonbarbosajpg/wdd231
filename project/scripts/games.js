
// GAMING ZONE - GAMES JAVASCRIPT
import "./main.js";

// Select HTML elements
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

// Get saved favorites from Local Storage
function getFavorites() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {

        console.error("Could not read favorites:", error);
        return [];

    }

}

// Save favorites in Local Storage
function saveFavorites(favorites) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(favorites)
        );

        return true;

    } catch (error) {

        console.error("Could not save favorites:", error);
        return false;

    }

}

// Create information paragraphs
function createInfo(label, value) {

    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;

    paragraph.append(
        strong,
        document.createTextNode(String(value))
    );

    return paragraph;

}

// Generate game cards dynamically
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

        const title = document.createElement("h3");

        title.textContent = game.name;

        const detailsButton = document.createElement("button");

        detailsButton.type = "button";
        detailsButton.className = "details-button";
        detailsButton.textContent = "Details";

        const favoriteButton = document.createElement("button");

        favoriteButton.type = "button";
        favoriteButton.className =
            "favorite-button button-secondary";

        favoriteButton.textContent = isFavorite
            ? "Remove favorite"
            : "Add favorite";

        favoriteButton.setAttribute(
            "aria-pressed",
            String(isFavorite)
        );

        // Display four game properties
        article.append(
            title,
            createInfo("Genre", game.genre),
            createInfo("Platform", game.platform),
            createInfo("Type", game.rating)
        );

        const actions = document.createElement("div");

        actions.className = "card-actions";

        actions.append(detailsButton, favoriteButton);

        article.append(actions);

        // Open the game modal
        detailsButton.addEventListener("click", () => {

            dialogTitle.textContent = game.name;

            dialogDescription.textContent =
                game.description;

            dialogDetails.textContent =
                `${game.genre} | ${game.platform} | ${game.rating}`;

            gameDialog.showModal();

        });

        // Add or remove favorites
        favoriteButton.addEventListener("click", () => {

            const currentFavorites = getFavorites();

            const updatedFavorites =
                currentFavorites.includes(game.id)
                    ? currentFavorites.filter(
                        (id) => id !== game.id
                    )
                    : [...currentFavorites, game.id];

            const saved = saveFavorites(updatedFavorites);

            applyFilters();

            if (!saved) {

                statusMessage.textContent =
                    "Favorites could not be saved in this browser.";

            }

        });

        gamesContainer.append(article);

    });

}

// Apply search and filters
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

// Fetch JSON data
async function loadGames() {

    try {

        statusMessage.textContent = "Loading games...";

        const response = await fetch("games.json");

        if (!response.ok) {

            throw new Error(
                `Request failed: ${response.status}`
            );

        }

        const data = await response.json();

        if (!Array.isArray(data)) {

            throw new Error("Invalid game data.");

        }

        allGames = data.filter((game) =>
            game &&
            typeof game.id === "number" &&
            typeof game.name === "string" &&
            typeof game.genre === "string" &&
            typeof game.platform === "string" &&
            typeof game.rating === "string" &&
            typeof game.description === "string"
        );

        if (allGames.length === 0) {

            throw new Error("No valid games were found.");

        }

        // Generate genre options from JSON data
        const genres = [
            ...new Set(
                allGames.map((game) => game.genre)
            )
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

// Event listeners
searchInput.addEventListener("input", applyFilters);

genreSelect.addEventListener("change", applyFilters);

favoritesOnly.addEventListener("change", applyFilters);

closeDialog.addEventListener("click", () => {

    gameDialog.close();

});

// Start the application
loadGames();
