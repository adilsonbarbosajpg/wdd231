
import { attractions } from "../data/discover.mjs";

const cardsContainer = document.querySelector("#discover-cards");

function displayAttractions(items) {
    items.forEach((item, index) => {
        const card = document.createElement("section");

        card.classList.add("discover-card", `area-${index + 1}`);

        card.innerHTML = `
            <h2>${item.name}</h2>

            <figure>
                <img src="images/${item.image}"
                     alt="${item.name}"
                     loading="lazy"
                     width="300"
                     height="200">
            </figure>

            <address>${item.address}</address>

            <p>${item.description}</p>

            <button type="button" class="learn-more">
                Learn More
            </button>
        `;

        card.querySelector(".learn-more").addEventListener("click", () => {
            const search = encodeURIComponent(item.name + " " + item.address);
            window.open(`https://www.google.com/maps/search/?api=1&query=${search}`, "_blank");
        });

        cardsContainer.appendChild(card);
    });
}

displayAttractions(attractions);

// VISITOR MESSAGE

const visitMessage = document.querySelector("#visit-message");
const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (!lastVisit) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const difference = currentVisit - Number(lastVisit);
    const oneDay = 24 * 60 * 60 * 1000;

    if (difference < oneDay) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const days = Math.floor(difference / oneDay);
        const word = days === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${days} ${word} ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);

// NAVIGATION

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
});

// FOOTER

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;
