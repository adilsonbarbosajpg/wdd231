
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
}

// Display the submitted form information.
const result = document.querySelector("#form-result");

if (result) {
    const params = new URLSearchParams(window.location.search);

    const name = params.get("name");
    const game = params.get("game");
    const email = params.get("email");

    if (name && game && email) {
        result.textContent =
            `Thank you, ${name}. Your favorite game is ${game}. We received your email: ${email}.`;
    } else {
        result.textContent =
            "No complete form information was received. Please return to the guides page and submit the form.";
    }
}
