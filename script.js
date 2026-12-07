const toggle = document.querySelector("#theme-toggle");

toggle.addEventListener("click", () => {
    const html = document.documentElement;

    const newTheme =
        html.dataset.theme === "dark" ? "light" : "dark";

    html.dataset.theme = newTheme;

    localStorage.setItem("theme", newTheme);
});