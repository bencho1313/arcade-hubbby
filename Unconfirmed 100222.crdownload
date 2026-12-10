const gamesGrid = document.getElementById("games-grid");
const statusMessage = document.getElementById("status-message");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

const gameModal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const gameFrame = document.getElementById("game-frame");
const closeBtn = document.getElementById("close-btn");
const reloadBtn = document.getElementById("reload-btn");
const fullscreenBtn = document.getElementById("fullscreen-btn");

let allGames = [];
let currentGameUrl = "";

// 1. Load games from games.json
async function loadGames() {
  try {
    const response = await fetch("games.json");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    allGames = await response.json();
    populateCategories(allGames);
    renderGames(allGames);
  } catch (error) {
    console.error("Error loading games.json:", error);
    statusMessage.textContent =
      "Could not load games.json. Make sure you are running this site through a local web server (not file://).";
    statusMessage.classList.remove("hidden");
  }
}

// 2. Populate the category dropdown automatically
function populateCategories(games) {
  const categories = [...new Set(games.map((g) => g.category))].sort();
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

// 3. Render game cards
function renderGames(games) {
  gamesGrid.innerHTML = "";

  if (games.length === 0) {
    statusMessage.textContent = "No games found matching your search.";
    statusMessage.classList.remove("hidden");
    return;
  }

  statusMessage.classList.add("hidden");

  games.forEach((game) => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.addEventListener("click", () => openGame(game));

    const img = document.createElement("img");
    img.src = game.thumbnail;
    img.alt = game.title;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "game-info";

    const title = document.createElement("div");
    title.className = "game-title";
    title.textContent = game.title;

    const category = document.createElement("span");
    category.className = "game-category";
    category.textContent = game.category;

    info.appendChild(title);
    info.appendChild(category);
    card.appendChild(img);
    card.appendChild(info);

    gamesGrid.appendChild(card);
  });
}

// 4. Filter games by search text and category
function filterGames() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filtered = allGames.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(query);
    const matchesCategory =
      selectedCategory === "all" || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  renderGames(filtered);
}

// 5. Open and close the game iframe modal
function openGame(game) {
  currentGameUrl = game.url;
  modalTitle.textContent = game.title;
  gameFrame.src = game.url;
  gameModal.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeGame() {
  gameModal.classList.add("hidden");
  gameFrame.src = ""; // Clears the iframe so audio and CPU usage stop
  currentGameUrl = "";
  document.body.style.overflow = "";
}

// Event Listeners
searchInput.addEventListener("input", filterGames);
categoryFilter.addEventListener("change", filterGames);
closeBtn.addEventListener("click", closeGame);

reloadBtn.addEventListener("click", () => {
  if (currentGameUrl) {
    gameFrame.src = currentGameUrl;
  }
});

fullscreenBtn.addEventListener("click", () => {
  if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  } else if (gameFrame.webkitRequestFullscreen) {
    gameFrame.webkitRequestFullscreen();
  }
});

// Close game when pressing Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !gameModal.classList.contains("hidden")) {
    closeGame();
  }
});

// Initialize
loadGames();