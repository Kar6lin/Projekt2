// TLAČÍTKO nahoru

// najdeme si tlačítko podle id
const scrollBtn = document.getElementById("scrollTopBtn");

// když uživatel scrolluje, ukážeme nebo schováme tlačítko
window.addEventListener("scroll", function () {
  if (!scrollBtn) return;

  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    scrollBtn.classList.add("is-visible");
  } else {
    scrollBtn.classList.remove("is-visible");
  }
});

// po kliknutí na tlačítko posuneme stránku nahoru
if (scrollBtn) {
  scrollBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
