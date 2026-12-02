
const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const menuIsOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", menuIsOpen);
        menuButton.textContent = menuIsOpen ? "✕" : "☰";
    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        });
    });
}
