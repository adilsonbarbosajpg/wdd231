
// GAMING ZONE - MAIN JAVASCRIPT

// Responsive navigation
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    // Close the mobile menu after selecting a page
    navigation.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}

// Display submitted form information
const result = document.querySelector("#form-result");

if (result) {

    const params = new URLSearchParams(window.location.search);

    const name = params.get("name");
    const game = params.get("game");
    const email = params.get("email");

    if (
        name && name.trim() !== "" &&
        game && game.trim() !== "" &&
        email && email.trim() !== ""
    ) {

        result.textContent =
            `Thank you, ${name.trim()}! Your favorite game is ${game.trim()}. We received your email: ${email.trim()}.`;

    } else {

        result.textContent =
            "No complete form information was received. Please return to the guides page and submit the form.";

    }

}
