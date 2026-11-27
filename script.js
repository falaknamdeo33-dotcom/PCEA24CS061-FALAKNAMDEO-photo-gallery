const lightbox = document.querySelector("#lightbox");
const largeTile = document.querySelector("#large-tile");
const largeTitle = document.querySelector("#large-title");
const closeButton = document.querySelector(".close-button");
const tiles = document.querySelectorAll(".tile");

function closeLightbox() {
  lightbox.classList.add("hidden");
}

tiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    const title = tile.querySelector("span").textContent;
    largeTitle.textContent = title;
    largeTile.style.background = tile.style.background;
    lightbox.classList.remove("hidden");
    closeButton.focus();
  });
});

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
    closeLightbox();
  }
});
