// najdu si select (roletku) a div pro filmy
const select = document.getElementById("searchSelect");
const moviesContainer = document.getElementById("moviesContainer");

// vezmu parametr ?q= z adresy stránky
const urlParams = new URLSearchParams(window.location.search);
let initialQuery = (urlParams.get("q") || "").trim();

// funkce na zobrazení zprávy (místo filmů)
function renderMessage(text) {
  moviesContainer.innerHTML = `<p>${text}</p>`;
}

// funkce, která stáhne a ukáže filmy
async function loadMovies(query) {
  if (!query) {
    moviesContainer.innerHTML = "";
    return;
  }

  renderMessage("Načítám filmy...");

  try {
    // zavolám API
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();

    moviesContainer.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
      renderMessage("Nic nebylo nalezeno.");
      return;
    }

    // projdu výsledky a udělám kartičky
    data.forEach((item) => {
      const show = item.show;
      const card = document.createElement("div");
      card.className = "movie-card";

      if (show.image && show.image.medium) {
        const img = document.createElement("img");
        img.src = show.image.medium;
        img.alt = show.name || "Bez názvu";
        card.appendChild(img);
      } else {
        const noImg = document.createElement("p");
        noImg.textContent = "Obrázek není k dispozici";
        card.appendChild(noImg);
      }

      const title = document.createElement("h3");
      title.textContent = show.name || "Bez názvu";
      card.appendChild(title);

      moviesContainer.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    renderMessage("Chyba při načítání.");
  }
}

// až se načte stránka
document.addEventListener("DOMContentLoaded", () => {
  // když je v URL ?q=..., rovnou načti
  if (initialQuery) {
    if (select) select.value = initialQuery;
    loadMovies(initialQuery);
  }

  // když uživatel změní roletku
  if (select) {
    select.addEventListener("change", (event) => {
      const q = (event.target.value || "").trim();

      // když je prázdné, vyčisti se
      if (!q) {
        const p = new URLSearchParams(window.location.search);
        p.delete("q");
        history.replaceState(null, "", `?${p.toString()}`);
        moviesContainer.innerHTML = "";
        return;
      }

      // jinak nastav ?q= do URL a načti filmy
      const p = new URLSearchParams(window.location.search);
      p.set("q", q);
      history.replaceState(null, "", `?${p.toString()}`);
      loadMovies(q);
    });
  }
});
