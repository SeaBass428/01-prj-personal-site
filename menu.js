const menuButton = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");

function setMenuOpen(isOpen) {
	siteHeader.classList.toggle("menu-open", isOpen);
	menuButton.setAttribute("aria-expanded", String(isOpen));
	menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
	setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

document.querySelectorAll(".site-nav a").forEach((link) => {
	link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
		setMenuOpen(false);
		menuButton.focus();
	}
});

window.addEventListener("resize", () => {
	if (window.innerWidth > 650) {
		setMenuOpen(false);
	}
});
