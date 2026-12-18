// Small helper: remember dark mode after you refresh the page.
// The colours still come from CSS; this only saves on/off in localStorage.
document.addEventListener("DOMContentLoaded", function () {
    const darkToggle = document.getElementById("dark-mode-toggle");
    if (!darkToggle) {
        return;
    }

    const storageKey = "sp-sibiya-yt-dark-mode";

    if (localStorage.getItem(storageKey) === "on") {
        darkToggle.checked = true;
    }

    darkToggle.addEventListener("change", function () {
        localStorage.setItem(storageKey, darkToggle.checked ? "on" : "off");
    });
});