/* ==========================================================================
   Rubens Unblocked Games - Main Application Script
   ========================================================================== */

const STORAGE_FAVS_KEY = "rubens_unblocked_favorites_v1";

// Fallback catalog used automatically if opened directly via file://
const FALLBACK_GAMES = [
  {
    id: "neon-dash",
    title: "Neon Dash",
    category: "Action",
    tags: ["Action", "Arcade"],
    popular: true,
    builtin: "neon-dash",
    url: "",
    thumbnail: "",
    art: "dash",
    colors: ["#0284c7", "#38bdf8", "#facc15"],
    controls: "Space / Up Arrow / Click or Tap to jump over spikes."
  },
  {
    id: "turbo-drift",
    title: "Turbo Drift",
    category: "Racing",
    tags: ["Racing", "Action"],
    popular: true,
    builtin: "turbo-drift",
    url: "",
    thumbnail: "",
    art: "slope",
    colors: ["#052e16", "#22c55e", "#ef4444"],
    controls: "Left / Right Arrows, A / D, or Tap left/right side to steer."
  },
  {
    id: "2048",
    title: "2048",
    category: "Puzzle",
    tags: ["Puzzle"],
    popular: true,
    url: "https://gabrielecirulli.github.io/2048/",
    thumbnail: "",
    art: "blocks",
    colors: ["#78350f", "#f59e0b", "#fef08a"],
    controls: "Arrow keys or swipe to merge matching number tiles."
  },
  {
    id: "hextris",
    title: "Hextris",
    category: "Arcade",
    tags: ["Arcade", "Puzzle"],
    popular: true,
    url: "https://hextris.github.io/hextris/",
    thumbnail: "",
    art: "hex",
    colors: ["#1e3a8a", "#3b82f6", "#a855f7"],
    controls: "Left / Right Arrows to rotate the hexagon and match 3 colors."
  },
  {
    id: "clumsy-bird",
    title: "Clumsy Bird",
    category: "Arcade",
    tags: ["Arcade"],
    popular: true,
    url: "https://ellisonleao.github.io/clumsy-bird/",
    thumbnail: "",
    art: "bird",
    colors: ["#065f46", "#22c55e", "#facc15"],
    controls: "Spacebar or Click to flap between the pipes."
  },
  {
    id: "neon-pong",
    title: "Neon Pong 2P",
    category: "Sports",
    tags: ["Sports", "Multiplayer"],
    popular: true,
    builtin: "neon-pong",
    url: "",
    thumbnail: "",
    art: "pong",
    colors: ["#2e1065", "#9333ea", "#22d3ee"],
    controls: "1P: Mouse or W/S | 2P: W/S vs Up/Down Arrows. First to 7 wins!"
  },
  {
    id: "astray",
    title: "Astray 3D",
    category: "Action",
    tags: ["Action", "Puzzle"],
    popular: false,
    url: "https://wwwtyro.github.io/Astray/",
    thumbnail: "",
    art: "maze",
    colors: ["#3b0764", "#a855f7", "#e879f9"],
    controls: "Arrow keys to roll the sphere through the 3D WebGL maze."
  },
  {
    id: "hexgl",
    title: "HexGL Racer",
    category: "Racing",
    tags: ["Racing"],
    popular: false,
    url: "https://hexgl.bkcore.com/play/",
    thumbnail: "",
    art: "racer",
    colors: ["#172554", "#6366f1", "#38bdf8"],
    controls: "Arrow keys to steer your anti-gravity ship across neon tracks."
  },
  {
    id: "cyber-connect-4",
    title: "Cyber Connect 4",
    category: "Multiplayer",
    tags: ["Multiplayer", "Puzzle"],
    popular: false,
    builtin: "connect-four",
    url: "",
    thumbnail: "",
    art: "connect",
    colors: ["#312e81", "#8b5cf6", "#f43f5e"],
    controls: "Click a column to drop your neon disc. Play vs AI or 2 Players!"
  },
  {
    id: "tower-stack",
    title: "Tower Stack",
    category: "Arcade",
    tags: ["Arcade"],
    popular: false,
    url: "https://iamkun.github.io/tower_game/",
    thumbnail: "",
    art: "tower",
    colors: ["#4c1d95", "#ec4899", "#fbbf24"],
    controls: "Click or tap to drop each swinging floor cleanly on the tower."
  },
  {
    id: "classic-snake",
    title: "Classic Snake",
    category: "Arcade",
    tags: ["Arcade"],
    popular: false,
    url: "https://lorecioni.github.io/snake/",
    thumbnail: "",
    art: "snake",
    colors: ["#064e3b", "#10b981", "#a3e635"],
    controls: "Arrow keys to steer the snake and eat fruit without crashing."
  },
  {
    id: "blockrain",
    title: "Blockrain Tetris",
    category: "Puzzle",
    tags: ["Puzzle", "Arcade"],
    popular: false,
    url: "https://aerolab.github.io/blockrain.js/",
    thumbnail: "",
    art: "tetris",
    colors: ["#1e1b4b", "#8b5cf6", "#06b6d4"],
    controls: "Arrow keys to move, rotate, and drop falling blocks."
  }
];

// DOM References
const gamesGrid = document.getElementById("games-grid");
const emptyState = document.getElementById("empty-state");
const emptyMessage = document.getElementById("empty-message");
const sectionHeading = document.getElementById("section-heading");
const sectionIcon = document.getElementById("section-icon");
const resultsCount = document.getElementById("results-count");
const viewAllBtn = document.getElementById("view-all-btn");

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const categoryPills = document.querySelectorAll(".category-pill[data-category]");
const moreCategoriesBtn = document.getElementById("more-categories-btn");
const extraCategoriesBar = document.getElementById("extra-categories");
const favoritesCountEl = document.getElementById("favorites-count");
const randomGameBtn = document.getElementById("random-game-btn");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const navLinks = document.querySelectorAll(".nav-link");
const navLinksContainer = document.getElementById("nav-links");
const menuToggle = document.getElementById("menu-toggle");
const playNowBtn = document.getElementById("play-now-btn");
const startPlayingBtn = document.getElementById("start-playing-btn");
const statTotalGames = document.getElementById("stat-total-games");

// Modal DOM References
const gameModal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalControls = document.getElementById("modal-controls");
const gameFrame = document.getElementById("game-frame");
const iframeLoader = document.getElementById("iframe-loader");
const favoriteBtn = document.getElementById("favorite-btn");
const reloadBtn = document.getElementById("reload-btn");
const newtabBtn = document.getElementById("newtab-btn");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const closeBtn = document.getElementById("close-btn");

// Application State
let allGames = [];
let activeCategory = "Popular";
let searchQuery = "";
let currentGame = null;
let favorites = loadFavorites();

const CATEGORY_ICONS = {
  Popular: "🔥",
  Action: "🏆",
  Arcade: "🎮",
  Puzzle: "🧩",
  Sports: "⚽",
  Racing: "🏁",
  Multiplayer: "👾",
  All: "🕹️",
  Favorites: "❤️"
};

/* ==========================================================================
   1. Initialization & Data Loading
   ========================================================================== */

async function init() {
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  try {
    const response = await fetch("games.json");
    if (!response.ok) throw new Error("Could not fetch games.json");
    const data = await response.json();
    allGames = Array.isArray(data) && data.length ? data : FALLBACK_GAMES;
  } catch (err) {
    // Seamless fallback when running directly via file://
    allGames = FALLBACK_GAMES;
  }

  statTotalGames.textContent = `${allGames.length}+`;
  updateFavoritesBadge();
  applyFilters();
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_FAVS_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify([...favorites]));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  updateFavoritesBadge();
}

function updateFavoritesBadge() {
  favoritesCountEl.textContent = favorites.size;
}

/* ==========================================================================
   2. Cover Art Generator (Used when thumbnail is blank or fails to load)
   ========================================================================== */

function generateCoverArt(game) {
  const [c1, c2, c3] = game.colors || ["#2e1065", "#8b5cf6", "#38bdf8"];
  const art = game.art || "default";

  const patterns = {
    dash: `
      <rect width="320" height="200" fill="url(#g)" />
      <g opacity="0.22" stroke="#fff" stroke-width="1">
        <path d="M0 160H320M0 120H320M0 80H320M64 0V200M128 0V200M192 0V200M256 0V200"/>
      </g>
      <rect x="115" y="48" width="90" height="90" rx="14" transform="rotate(-10 160 93)" fill="${c3}" stroke="#090612" stroke-width="7"/>
      <rect x="136" y="72" width="16" height="16" rx="3" transform="rotate(-10 144 80)" fill="#090612"/>
      <rect x="169" y="66" width="16" height="16" rx="3" transform="rotate(-10 177 74)" fill="#090612"/>
      <rect x="142" y="102" width="44" height="12" rx="4" transform="rotate(-10 164 108)" fill="#090612"/>
      <polygon points="35,172 60,126 85,172" fill="#0f172a" stroke="${c2}" stroke-width="3"/>
      <polygon points="240,172 265,126 290,172" fill="#0f172a" stroke="${c2}" stroke-width="3"/>
    `,
    slope: `
      <rect width="320" height="200" fill="#04150b" />
      <g stroke="${c2}" stroke-width="2" opacity="0.85">
        <line x1="160" y1="35" x2="10" y2="200"/><line x1="160" y1="35" x2="85" y2="200"/>
        <line x1="160" y1="35" x2="160" y2="200"/><line x1="160" y1="35" x2="235" y2="200"/>
        <line x1="160" y1="35" x2="310" y2="200"/>
        <line x1="0" y1="75" x2="320" y2="75"/><line x1="0" y1="115" x2="320" y2="115"/>
        <line x1="0" y1="162" x2="320" y2="162"/>
      </g>
      <circle cx="160" cy="116" r="44" fill="${c3}" stroke="#ff8888" stroke-width="3"/>
      <ellipse cx="160" cy="116" rx="44" ry="18" fill="none" stroke="#180505" stroke-width="3"/>
      <ellipse cx="160" cy="116" rx="18" ry="44" fill="none" stroke="#180505" stroke-width="3"/>
    `,
    blocks: `
      <rect width="320" height="200" fill="url(#g)" />
      <rect x="44" y="34" width="68" height="62" rx="10" fill="rgba(255,255,255,0.2)"/>
      <rect x="126" y="34" width="68" height="62" rx="10" fill="${c3}"/>
      <rect x="208" y="34" width="68" height="62" rx="10" fill="#fb923c"/>
      <rect x="44" y="108" width="68" height="62" rx="10" fill="#f97316"/>
      <rect x="126" y="108" width="150" height="62" rx="10" fill="#0f172a" stroke="${c3}" stroke-width="3"/>
      <text x="201" y="149" text-anchor="middle" fill="${c3}" font-family="sans-serif" font-weight="900" font-size="34">2048</text>
    `,
    hex: `
      <rect width="320" height="200" fill="url(#g)" />
      <polygon points="160,26 226,64 226,136 160,174 94,136 94,64" fill="#0f172a" stroke="${c3}" stroke-width="8"/>
      <polygon points="160,54 202,78 202,122 160,146 118,122 118,78" fill="${c2}" stroke="#ffffff" stroke-width="4"/>
      <circle cx="160" cy="100" r="18" fill="#facc15"/>
    `,
    bird: `
      <rect width="320" height="200" fill="url(#g)" />
      <rect x="52" y="0" width="38" height="72" rx="4" fill="#15803d" stroke="#052e16" stroke-width="4"/>
      <rect x="234" y="114" width="38" height="86" rx="4" fill="#15803d" stroke="#052e16" stroke-width="4"/>
      <ellipse cx="155" cy="102" rx="34" ry="26" fill="${c3}" stroke="#090612" stroke-width="5"/>
      <circle cx="170" cy="94" r="7" fill="#fff"/><circle cx="172" cy="94" r="3.5" fill="#000"/>
      <polygon points="184,102 206,108 184,116" fill="#f97316" stroke="#090612" stroke-width="3"/>
    `,
    pong: `
      <rect width="320" height="200" fill="#090612" />
      <line x1="160" y1="16" x2="160" y2="184" stroke="rgba(168,85,247,0.4)" stroke-width="4" stroke-dasharray="10 10"/>
      <rect x="34" y="48" width="16" height="72" rx="8" fill="${c2}"/>
      <rect x="270" y="84" width="16" height="72" rx="8" fill="${c3}"/>
      <circle cx="176" cy="94" r="13" fill="#ffffff"/>
      <circle cx="152" cy="102" r="9" fill="${c2}" opacity="0.45"/>
      <circle cx="132" cy="108" r="6" fill="${c2}" opacity="0.22"/>
    `,
    maze: `
      <rect width="320" height="200" fill="url(#g)" />
      <g stroke="${c3}" stroke-width="6" fill="none" stroke-linecap="round">
        <rect x="44" y="28" width="232" height="144" rx="10"/>
        <path d="M92 28V118H166V74H224V172"/>
        <path d="M132 172V138H204"/>
      </g>
      <circle cx="128" cy="76" r="14" fill="#ffffff"/>
    `,
    racer: `
      <rect width="320" height="200" fill="url(#g)" />
      <polygon points="160,34 214,158 160,136 106,158" fill="${c3}" stroke="#ffffff" stroke-width="4"/>
      <polygon points="160,54 182,126 160,116 138,126" fill="#0f172a"/>
      <path d="M30 182L120 110M290 182L200 110" stroke="${c2}" stroke-width="5" opacity="0.7"/>
    `,
    connect: `
      <rect width="320" height="200" fill="url(#g)" />
      <rect x="52" y="24" width="216" height="152" rx="14" fill="#1e1b4b" stroke="${c2}" stroke-width="4"/>
      <circle cx="96" cy="64" r="16" fill="${c3}"/><circle cx="160" cy="64" r="16" fill="#090612"/>
      <circle cx="224" cy="64" r="16" fill="#facc15"/>
      <circle cx="96" cy="102" r="16" fill="#facc15"/><circle cx="160" cy="102" r="16" fill="${c3}"/>
      <circle cx="224" cy="102" r="16" fill="#090612"/>
      <circle cx="96" cy="140" r="16" fill="#facc15"/><circle cx="160" cy="140" r="16" fill="#facc15"/>
      <circle cx="224" cy="140" r="16" fill="${c3}"/>
    `,
    tower: `
      <rect width="320" height="200" fill="url(#g)" />
      <rect x="92" y="142" width="136" height="32" rx="6" fill="#312e81" stroke="#fff" stroke-width="2"/>
      <rect x="102" y="106" width="116" height="32" rx="6" fill="${c2}" stroke="#fff" stroke-width="2"/>
      <rect x="112" y="70" width="96" height="32" rx="6" fill="${c3}" stroke="#fff" stroke-width="2"/>
      <line x1="160" y1="0" x2="160" y2="56" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>
    `,
    snake: `
      <rect width="320" height="200" fill="url(#g)" />
      <path d="M52 140H136V76H226V116" fill="none" stroke="${c3}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="264" cy="116" r="14" fill="#ef4444" stroke="#fff" stroke-width="3"/>
    `,
    tetris: `
      <rect width="320" height="200" fill="url(#g)" />
      <g stroke="#090612" stroke-width="3">
        <rect x="64" y="128" width="32" height="32" rx="4" fill="#38bdf8"/>
        <rect x="96" y="128" width="32" height="32" rx="4" fill="#38bdf8"/>
        <rect x="128" y="128" width="32" height="32" rx="4" fill="#38bdf8"/>
        <rect x="160" y="128" width="32" height="32" rx="4" fill="#38bdf8"/>
        <rect x="160" y="64" width="32" height="32" rx="4" fill="#a855f7"/>
        <rect x="192" y="64" width="32" height="32" rx="4" fill="#a855f7"/>
        <rect x="224" y="64" width="32" height="32" rx="4" fill="#a855f7"/>
        <rect x="192" y="32" width="32" height="32" rx="4" fill="#a855f7"/>
      </g>
    `,
    default: `
      <rect width="320" height="200" fill="url(#g)" />
      <circle cx="160" cy="100" r="46" fill="rgba(255,255,255,0.14)" stroke="${c3}" stroke-width="4"/>
      <polygon points="148,78 184,100 148,122" fill="#ffffff"/>
    `
  };

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      ${patterns[art] || patterns.default}
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ==========================================================================
   3. Filtering & Rendering Games
   ========================================================================== */

function getFilteredGames() {
  const q = searchQuery.toLowerCase().trim();

  return allGames.filter((game) => {
    const tags = Array.isArray(game.tags) ? game.tags : [game.category];
    const matchesSearch =
      !q ||
      game.title.toLowerCase().includes(q) ||
      game.category.toLowerCase().includes(q) ||
      tags.some((t) => t.toLowerCase().includes(q));

    if (!matchesSearch) return false;

    if (q) return true; // Searching scans the full catalog
    if (activeCategory === "All") return true;
    if (activeCategory === "Popular") return Boolean(game.popular);
    if (activeCategory === "Favorites") return favorites.has(game.id);

    return game.category === activeCategory || tags.includes(activeCategory);
  });
}

function applyFilters() {
  const games = getFilteredGames();
  updateSectionHeader(games.length);
  renderGames(games);
}

function updateSectionHeader(count) {
  const q = searchQuery.trim();

  if (q) {
    sectionIcon.textContent = "🔍";
    sectionHeading.textContent = `Search Results for "${q}"`;
  } else if (activeCategory === "Popular") {
    sectionIcon.textContent = "🔥";
    sectionHeading.textContent = "Popular Games";
  } else if (activeCategory === "All") {
    sectionIcon.textContent = "🕹️";
    sectionHeading.textContent = "All Games";
  } else if (activeCategory === "Favorites") {
    sectionIcon.textContent = "❤️";
    sectionHeading.textContent = "Favorite Games";
  } else {
    sectionIcon.textContent = CATEGORY_ICONS[activeCategory] || "🎮";
    sectionHeading.textContent = `${activeCategory} Games`;
  }

  resultsCount.textContent = `${count} ${count === 1 ? "game" : "games"}`;
  viewAllBtn.classList.toggle("hidden", activeCategory === "All" && !q);
}

function renderGames(games) {
  gamesGrid.innerHTML = "";

  if (games.length === 0) {
    emptyMessage.textContent =
      activeCategory === "Favorites"
        ? "You haven't favorited any games yet. Open a game and click ♡ Favorite!"
        : "No games found matching your search.";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  games.forEach((game) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "game-card";
    card.setAttribute("aria-label", `Play ${game.title}`);
    card.addEventListener("click", () => openGame(game));

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "game-thumb-wrap";

    const img = document.createElement("img");
    img.className = "game-thumb";
    img.alt = game.title;
    img.loading = "lazy";
    img.src = game.thumbnail || generateCoverArt(game);
    img.addEventListener("error", () => {
      img.src = generateCoverArt(game);
    });

    const tag = document.createElement("span");
    tag.className = "card-tag";
    tag.textContent = game.category;

    const overlay = document.createElement("div");
    overlay.className = "game-play-overlay";
    overlay.innerHTML = '<span class="play-pill" aria-hidden="true">▶</span>';

    thumbWrap.appendChild(img);
    thumbWrap.appendChild(tag);

    if (favorites.has(game.id)) {
      const favIcon = document.createElement("span");
      favIcon.className = "card-fav-indicator";
      favIcon.textContent = "💜";
      thumbWrap.appendChild(favIcon);
    }

    thumbWrap.appendChild(overlay);

    const body = document.createElement("div");
    body.className = "game-card-body";

    const title = document.createElement("div");
    title.className = "game-title";
    title.textContent = game.title;

    body.appendChild(title);
    card.appendChild(thumbWrap);
    card.appendChild(body);
    gamesGrid.appendChild(card);
  });
}

function setActiveCategory(category) {
  activeCategory = category;

  categoryPills.forEach((pill) => {
    const cat = pill.dataset.category;
    if (cat === "More") return;
    pill.classList.toggle("active", cat === category);
  });

  applyFilters();
}

/* ==========================================================================
   4. Game Player Modal
   ========================================================================== */

function openGame(game) {
  currentGame = game;
  modalTitle.textContent = game.title;
  modalCategory.textContent = game.category;
  modalControls.textContent = game.controls || "Use keyboard or mouse/touch controls to play.";

  updateFavoriteButton();
  iframeLoader.classList.remove("hidden");
  gameModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  loadGameIntoFrame(game);
}

function loadGameIntoFrame(game) {
  iframeLoader.classList.remove("hidden");
  gameFrame.removeAttribute("srcdoc");
  gameFrame.src = "about:blank";

  if (game.builtin && BUILTIN_GAMES[game.builtin]) {
    newtabBtn.classList.add("hidden");
    requestAnimationFrame(() => {
      gameFrame.srcdoc = BUILTIN_GAMES[game.builtin]();
    });
  } else if (game.url) {
    newtabBtn.href = game.url;
    newtabBtn.classList.remove("hidden");
    requestAnimationFrame(() => {
      gameFrame.src = game.url;
    });
  }
}

function closeGame() {
  gameModal.classList.add("hidden");
  gameFrame.removeAttribute("srcdoc");
  gameFrame.src = "about:blank";
  currentGame = null;
  document.body.style.overflow = "";
}

function updateFavoriteButton() {
  if (!currentGame) return;
  const isFav = favorites.has(currentGame.id);
  favoriteBtn.textContent = isFav ? "♥ Favorited" : "♡ Favorite";
  favoriteBtn.classList.toggle("is-favorited", isFav);
}

gameFrame.addEventListener("load", () => {
  if (!gameModal.classList.contains("hidden")) {
    iframeLoader.classList.add("hidden");
  }
});

/* ==========================================================================
   5. Event Listeners
   ========================================================================== */

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearchBtn.classList.toggle("hidden", !searchQuery.length);
  applyFilters();
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("games-section").scrollIntoView({ behavior: "smooth" });
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.classList.add("hidden");
  searchInput.focus();
  applyFilters();
});

categoryPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const category = pill.dataset.category;

    if (category === "More") {
      const isHidden = extraCategoriesBar.classList.toggle("hidden");
      moreCategoriesBtn.classList.toggle("active", !isHidden);
      return;
    }

    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    setActiveCategory(category);
  });
});

viewAllBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.classList.add("hidden");
  extraCategoriesBar.classList.remove("hidden");
  moreCategoriesBtn.classList.add("active");
  setActiveCategory("All");
});

resetFiltersBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.classList.add("hidden");
  setActiveCategory("All");
});

randomGameBtn.addEventListener("click", () => {
  if (!allGames.length) return;
  const pick = allGames[Math.floor(Math.random() * allGames.length)];
  openGame(pick);
});

playNowBtn.addEventListener("click", () => {
  const popular = allGames.filter((g) => g.popular);
  const pool = popular.length ? popular : allGames;
  openGame(pool[Math.floor(Math.random() * pool.length)]);
});

startPlayingBtn.addEventListener("click", () => {
  document.getElementById("games-section").scrollIntoView({ behavior: "smooth" });
});

favoriteBtn.addEventListener("click", () => {
  if (!currentGame) return;
  if (favorites.has(currentGame.id)) {
    favorites.delete(currentGame.id);
  } else {
    favorites.add(currentGame.id);
  }
  saveFavorites();
  updateFavoriteButton();
  applyFilters();
});

reloadBtn.addEventListener("click", () => {
  if (currentGame) loadGameIntoFrame(currentGame);
});

fullscreenBtn.addEventListener("click", () => {
  if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  } else if (gameFrame.webkitRequestFullscreen) {
    gameFrame.webkitRequestFullscreen();
  }
});

closeBtn.addEventListener("click", closeGame);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !gameModal.classList.contains("hidden")) {
    closeGame();
  }
});

// Navbar Active State & Mobile Drawer
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    navLinksContainer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

    if (link.dataset.nav === "games") {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.classList.add("hidden");
      setActiveCategory("All");
    } else if (link.dataset.nav === "home") {
      setActiveCategory("Popular");
    }
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinksContainer.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

/* ==========================================================================
   6. Built-In Playable HTML5 Games (Work 100% Offline & Unblocked)
   ========================================================================== */

const BUILTIN_GAMES = {
  "neon-dash": () => `<!DOCTYPE html><html><head><style>
    html,body{margin:0;height:100%;background:#07050c;color:#fff;font-family:system-ui,sans-serif;overflow:hidden;display:flex;align-items:center;justify-content:center}
    canvas{width:100%;height:100%;display:block;touch-action:manipulation}
    .hud{position:fixed;top:16px;left:20px;right:20px;display:flex;justify-content:space-between;font-weight:800;font-size:18px;pointer-events:none;text-shadow:0 0 12px #a855f7}
    .msg{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(7,5,12,0.68);text-align:center}
    .msg h1{margin:0 0 8px;color:#c084fc;font-size:38px}
    .msg button{margin-top:14px;padding:12px 28px;border:none;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;font-size:16px;font-weight:700;cursor:pointer;box-shadow:0 0 24px rgba(168,85,247,0.6)}
  </style></head><body>
    <div class="hud"><span id="sc">SCORE: 0</span><span id="hi">BEST: 0</span></div>
    <canvas id="c"></canvas>
    <div class="msg" id="ov"><h1>NEON DASH</h1><p>Press Space / Up Arrow or Tap to Jump</p><button id="go">START</button></div>
    <script>
      const c=document.getElementById('c'),x=c.getContext('2d'),ov=document.getElementById('ov'),scEl=document.getElementById('sc'),hiEl=document.getElementById('hi');
      let W,H,ground,player,obs,parts,score,best=+(localStorage.getItem('nd_best')||0),speed,running=false,gridX=0;
      hiEl.textContent='BEST: '+best;
      function resize(){W=c.width=innerWidth;H=c.height=innerHeight;ground=H*0.76;}
      addEventListener('resize',resize);resize();
      function reset(){
        player={x:W*0.18,y:ground-42,s:42,vy:0,rot:0,jumps:0};
        obs=[];parts=[];score=0;speed=7.2;running=true;ov.style.display='none';
      }
      function jump(){
        if(!running){reset();return;}
        if(player.jumps<2){player.vy=-14.5;player.jumps++;for(let i=0;i<8;i++)parts.push({x:player.x+20,y:player.y+40,vx:(Math.random()-0.5)*5,vy:Math.random()*3,l:1});}
      }
      addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();jump();}});
      c.addEventListener('pointerdown',jump);document.getElementById('go').onclick=reset;
      let spawnTimer=0;
      function loop(){
        requestAnimationFrame(loop);
        x.fillStyle='#07050c';x.fillRect(0,0,W,H);
        gridX=(gridX+(running?speed*0.5:1))%48;
        x.strokeStyle='rgba(139,92,246,0.14)';x.lineWidth=1;
        for(let gx=-gridX;gx<W;gx+=48){x.beginPath();x.moveTo(gx,0);x.lineTo(gx,ground);x.stroke();}
        for(let gy=0;gy<ground;gy+=48){x.beginPath();x.moveTo(0,gy);x.lineTo(W,gy);x.stroke();}
        x.fillStyle='#140d26';x.fillRect(0,ground,W,H-ground);
        x.strokeStyle='#a855f7';x.lineWidth=3;x.beginPath();x.moveTo(0,ground);x.lineTo(W,ground);x.stroke();
        if(!running)return;
        score++;speed=Math.min(13.5,7.2+score*0.002);
        const pts=Math.floor(score/6);scEl.textContent='SCORE: '+pts;
        if(pts>best){best=pts;localStorage.setItem('nd_best',best);hiEl.textContent='BEST: '+best;}
        player.vy+=0.78;player.y+=player.vy;
        if(player.y>=ground-player.s){player.y=ground-player.s;player.vy=0;player.jumps=0;player.rot=Math.round(player.rot/(Math.PI/2))*(Math.PI/2);}
        else{player.rot+=0.14;}
        spawnTimer-=speed;
        if(spawnTimer<=0){
          const dbl=Math.random()<0.35;
          obs.push({x:W+40,w:36,h:44});
          if(dbl)obs.push({x:W+78,w:36,h:44});
          spawnTimer=240+Math.random()*220;
        }
        for(let i=obs.length-1;i>=0;i--){
          const o=obs[i];o.x-=speed;
          x.fillStyle='#ec4899';x.strokeStyle='#f9a8d4';x.lineWidth=2;
          x.beginPath();x.moveTo(o.x,ground);x.lineTo(o.x+o.w/2,ground-o.h);x.lineTo(o.x+o.w,ground);x.closePath();x.fill();x.stroke();
          if(player.x+player.s-8>o.x+6 && player.x+8<o.x+o.w-6 && player.y+player.s-6>ground-o.h+8){
            running=false;ov.querySelector('h1').textContent='GAME OVER';
            ov.querySelector('p').textContent='Score: '+pts+' • Best: '+best;
            ov.querySelector('button').textContent='PLAY AGAIN';ov.style.display='flex';
          }
          if(o.x<-60)obs.splice(i,1);
        }
        for(let i=parts.length-1;i>=0;i--){
          const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.l-=0.05;
          x.fillStyle='rgba(192,132,252,'+p.l+')';x.fillRect(p.x,p.y,6,6);
          if(p.l<=0)parts.splice(i,1);
        }
        x.save();x.translate(player.x+player.s/2,player.y+player.s/2);x.rotate(player.rot);
        x.shadowColor='#facc15';x.shadowBlur=18;x.fillStyle='#facc15';x.fillRect(-21,-21,42,42);
        x.fillStyle='#090612';x.fillRect(-10,-9,7,7);x.fillRect(5,-9,7,7);x.fillRect(-9,6,20,5);
        x.restore();
      }
      loop();
    </script></body></html>`,

  "turbo-drift": () => `<!DOCTYPE html><html><head><style>
    html,body{margin:0;height:100%;background:#05080f;color:#fff;font-family:system-ui,sans-serif;overflow:hidden}
    canvas{width:100%;height:100%;display:block;touch-action:none}
    .hud{position:fixed;top:16px;left:20px;right:20px;display:flex;justify-content:space-between;font-weight:800;font-size:18px;pointer-events:none}
    .ov{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(5,8,15,0.72);text-align:center}
    .ov h1{margin:0 0 8px;color:#22c55e;font-size:38px;text-shadow:0 0 20px rgba(34,197,94,0.6)}
    .ov button{margin-top:14px;padding:12px 28px;border:none;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;font-size:16px;font-weight:700;cursor:pointer}
  </style></head><body>
    <div class="hud"><span id="sc">DISTANCE: 0m</span><span id="hi">BEST: 0m</span></div>
    <canvas id="c"></canvas>
    <div class="ov" id="ov"><h1>TURBO DRIFT</h1><p>Steer with A/D, Arrow Keys, or Tap Left / Right</p><button id="go">RACE NOW</button></div>
    <script>
      const c=document.getElementById('c'),x=c.getContext('2d'),ov=document.getElementById('ov'),scEl=document.getElementById('sc'),hiEl=document.getElementById('hi');
      let W,H,px=0,vx=0,obs=[],orbs=[],dist=0,best=+(localStorage.getItem('td_best')||0),speed=0.018,running=false,keys={l:0,r:0},lineOff=0;
      hiEl.textContent='BEST: '+best+'m';
      function resize(){W=c.width=innerWidth;H=c.height=innerHeight;}
      addEventListener('resize',resize);resize();
      function start(){px=0;vx=0;obs=[];orbs=[];dist=0;speed=0.018;running=true;ov.style.display='none';}
      addEventListener('keydown',e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')keys.l=1;if(e.code==='ArrowRight'||e.code==='KeyD')keys.r=1;if(e.code==='Space'&&!running)start();});
      addEventListener('keyup',e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')keys.l=0;if(e.code==='ArrowRight'||e.code==='KeyD')keys.r=0;});
      c.addEventListener('pointerdown',e=>{if(!running){start();return;}if(e.clientX<W/2)keys.l=1;else keys.r=1;});
      addEventListener('pointerup',()=>{keys.l=0;keys.r=0;});
      document.getElementById('go').onclick=start;
      let t=0;
      function proj(lane,z){const hy=H*0.34,scale=Math.pow(z,1.7),roadW=W*0.76*scale;return{x:W/2+lane*(roadW/2),y:hy+(H-hy)*scale,s:scale};}
      function loop(){
        requestAnimationFrame(loop);
        x.fillStyle='#05080f';x.fillRect(0,0,W,H);
        const hy=H*0.34;
        const grad=x.createLinearGradient(0,0,0,hy);grad.addColorStop(0,'#1e1038');grad.addColorStop(1,'#05080f');
        x.fillStyle=grad;x.fillRect(0,0,W,hy);
        x.strokeStyle='rgba(34,197,94,0.45)';x.lineWidth=2;
        [-1,-0.5,0,0.5,1].forEach(l=>{const p1=proj(l,0.02),p2=proj(l,1);x.beginPath();x.moveTo(p1.x,p1.y);x.lineTo(p2.x,p2.y);x.stroke();});
        lineOff=(lineOff+(running?speed*2.4:0.01))%0.1;
        for(let z=0.05;z<1;z+=0.1){const zz=z+lineOff,a=proj(-1,zz),b=proj(1,zz);x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}
        if(!running)return;
        vx=(keys.r-keys.l)*0.042;px=Math.max(-0.88,Math.min(0.88,px+vx));
        dist+=speed*80;speed=Math.min(0.036,0.018+dist*0.000012);
        const m=Math.floor(dist);scEl.textContent='DISTANCE: '+m+'m';
        if(m>best){best=m;localStorage.setItem('td_best',best);hiEl.textContent='BEST: '+best+'m';}
        t++;if(t%26===0)obs.push({lane:(Math.random()*1.6-0.8),z:0.04});
        if(t%55===0)orbs.push({lane:(Math.random()*1.5-0.75),z:0.04});
        for(let i=orbs.length-1;i>=0;i--){
          const o=orbs[i];o.z+=speed;const p=proj(o.lane,o.z);
          x.fillStyle='#a855f7';x.beginPath();x.arc(p.x,p.y,14*p.s+2,0,Math.PI*2);x.fill();
          if(o.z>0.82&&o.z<0.96&&Math.abs(o.lane-px)<0.22){dist+=25;orbs.splice(i,1);continue;}
          if(o.z>1.05)orbs.splice(i,1);
        }
        for(let i=obs.length-1;i>=0;i--){
          const o=obs[i];o.z+=speed;const p=proj(o.lane,o.z),sz=44*p.s+4;
          x.fillStyle='#ef4444';x.strokeStyle='#fca5a5';x.lineWidth=2;
          x.fillRect(p.x-sz/2,p.y-sz,sz,sz);x.strokeRect(p.x-sz/2,p.y-sz,sz,sz);
          if(o.z>0.84&&o.z<0.95&&Math.abs(o.lane-px)<0.21){
            running=false;ov.querySelector('h1').textContent='CRASHED!';
            ov.querySelector('p').textContent='Distance: '+m+'m • Best: '+best+'m';
            ov.querySelector('button').textContent='RACE AGAIN';ov.style.display='flex';
          }
          if(o.z>1.05)obs.splice(i,1);
        }
        const pp=proj(px,0.89);
        x.shadowColor='#22d3ee';x.shadowBlur=18;x.fillStyle='#22d3ee';
        x.beginPath();x.arc(pp.x,pp.y-14,18,0,Math.PI*2);x.fill();x.shadowBlur=0;
      }
      loop();
    </script></body></html>`,

  "neon-pong": () => `<!DOCTYPE html><html><head><style>
    html,body{margin:0;height:100%;background:#07050c;color:#fff;font-family:system-ui,sans-serif;overflow:hidden}
    canvas{width:100%;height:100%;display:block;touch-action:none}
    .ov{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(7,5,12,0.8);text-align:center;gap:12px}
    .ov h1{margin:0;color:#c084fc;font-size:38px}
    .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
    button{padding:12px 24px;border:none;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;font-size:15px;font-weight:700;cursor:pointer}
    button.alt{background:#1a132c;border:1.5px solid #8b5cf6}
  </style></head><body>
    <canvas id="c"></canvas>
    <div class="ov" id="ov">
      <h1>NEON PONG</h1>
      <p>1P: Mouse or W/S • 2P: W/S vs Arrow Up/Down • First to 7 wins</p>
      <div class="btns"><button id="m1">1 Player vs AI</button><button class="alt" id="m2">2 Players Local</button></div>
    </div>
    <script>
      const c=document.getElementById('c'),x=c.getContext('2d'),ov=document.getElementById('ov');
      let W,H,p1,p2,ball,s1=0,s2=0,twoP=false,running=false,keys={};
      function resize(){W=c.width=innerWidth;H=c.height=innerHeight;}
      addEventListener('resize',resize);resize();
      function resetBall(dir){ball={x:W/2,y:H/2,vx:dir*7.5,vy:(Math.random()*6-3),r:10};}
      function start(is2P){twoP=is2P;s1=0;s2=0;p1={y:H/2-50,h:100};p2={y:H/2-50,h:100};resetBall(1);running=true;ov.style.display='none';}
      document.getElementById('m1').onclick=()=>start(false);
      document.getElementById('m2').onclick=()=>start(true);
      addEventListener('keydown',e=>keys[e.code]=true);
      addEventListener('keyup',e=>keys[e.code]=false);
      c.addEventListener('pointermove',e=>{if(!twoP&&running)p1.y=Math.max(0,Math.min(H-p1.h,e.clientY-p1.h/2));});
      function loop(){
        requestAnimationFrame(loop);
        x.fillStyle='#07050c';x.fillRect(0,0,W,H);
        x.strokeStyle='rgba(168,85,247,0.3)';x.setLineDash([12,12]);x.lineWidth=3;
        x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke();x.setLineDash([]);
        x.fillStyle='rgba(255,255,255,0.85)';x.font='800 44px system-ui';x.textAlign='center';
        x.fillText(s1,W*0.25,60);x.fillText(s2,W*0.75,60);
        if(!running)return;
        if(keys.KeyW)p1.y-=8.5;if(keys.KeyS)p1.y+=8.5;
        if(twoP){if(keys.ArrowUp)p2.y-=8.5;if(keys.ArrowDown)p2.y+=8.5;}
        else{const target=ball.y-p2.h/2;p2.y+=(target-p2.y)*0.1;}
        p1.y=Math.max(0,Math.min(H-p1.h,p1.y));p2.y=Math.max(0,Math.min(H-p2.h,p2.y));
        ball.x+=ball.vx;ball.y+=ball.vy;
        if(ball.y<ball.r||ball.y>H-ball.r)ball.vy*=-1;
        if(ball.x<44&&ball.y>p1.y&&ball.y<p1.y+p1.h&&ball.vx<0){ball.vx*=-1.05;ball.vy+=(ball.y-(p1.y+p1.h/2))*0.12;}
        if(ball.x>W-44&&ball.y>p2.y&&ball.y<p2.y+p2.h&&ball.vx>0){ball.vx*=-1.05;ball.vy+=(ball.y-(p2.y+p2.h/2))*0.12;}
        if(ball.x<0){s2++;resetBall(1);}
        if(ball.x>W){s1++;resetBall(-1);}
        if(s1>=7||s2>=7){
          running=false;ov.querySelector('h1').textContent=(s1>=7?'PLAYER 1':(twoP?'PLAYER 2':'AI'))+' WINS!';
          ov.style.display='flex';
        }
        x.shadowBlur=18;x.shadowColor='#a855f7';x.fillStyle='#a855f7';x.fillRect(24,p1.y,14,p1.h);
        x.shadowColor='#22d3ee';x.fillStyle='#22d3ee';x.fillRect(W-38,p2.y,14,p2.h);
        x.shadowColor='#fff';x.fillStyle='#fff';x.beginPath();x.arc(ball.x,ball.y,ball.r,0,Math.PI*2);x.fill();
        x.shadowBlur=0;
      }
      loop();
    </script></body></html>`,

  "connect-four": () => `<!DOCTYPE html><html><head><style>
    html,body{margin:0;min-height:100%;background:#07050c;color:#fff;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
    .bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center}
    button{padding:8px 16px;border-radius:999px;border:1px solid #8b5cf6;background:#161026;color:#fff;font-weight:700;cursor:pointer}
    button.active{background:linear-gradient(135deg,#7c3aed,#a855f7)}
    #status{font-size:18px;font-weight:800;color:#e9d5ff}
    .board{display:grid;grid-template-columns:repeat(7,54px);gap:8px;padding:14px;background:#17112b;border:2px solid #7c3aed;border-radius:16px;box-shadow:0 0 34px rgba(139,92,246,0.35)}
    .cell{width:54px;height:54px;border-radius:50%;background:#080510;border:2px solid #2c1f4d;cursor:pointer;transition:transform 0.15s,background 0.2s}
    .cell:hover{border-color:#a855f7}
    .p1{background:radial-gradient(circle at 30% 30%,#f472b6,#e11d48);box-shadow:0 0 14px rgba(244,63,94,0.6)}
    .p2{background:radial-gradient(circle at 30% 30%,#67e8f9,#0284c7);box-shadow:0 0 14px rgba(56,189,248,0.6)}
    @media(max-width:500px){.board{grid-template-columns:repeat(7,38px);gap:6px;padding:10px}.cell{width:38px;height:38px}}
  </style></head><body>
    <div class="bar">
      <button id="vsAi" class="active">vs AI</button>
      <button id="vs2p">2 Players</button>
      <button id="rst">Restart</button>
    </div>
    <div id="status">Player 1 Turn (Pink)</div>
    <div class="board" id="b"></div>
    <script>
      const R=6,C=7,bEl=document.getElementById('b'),st=document.getElementById('status');
      let grid,turn,over,vsAI=true;
      function reset(){
        grid=Array.from({length:R},()=>Array(C).fill(0));turn=1;over=false;
        st.textContent='Player 1 Turn (Pink)';render();
      }
      function render(){
        bEl.innerHTML='';
        for(let r=0;r<R;r++)for(let c=0;c<C;c++){
          const d=document.createElement('div');
          d.className='cell'+(grid[r][c]===1?' p1':grid[r][c]===2?' p2':'');
          d.onclick=()=>drop(c);bEl.appendChild(d);
        }
      }
      function checkWin(p){
        const dirs=[[0,1],[1,0],[1,1],[1,-1]];
        for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const[dr,dc]of dirs){
          let k=0;while(k<4&&r+dr*k>=0&&r+dr*k<R&&c+dc*k>=0&&c+dc*k<C&&grid[r+dr*k][c+dc*k]===p)k++;
          if(k===4)return true;
        }
        return false;
      }
      function drop(col){
        if(over)return;
        let row=-1;for(let r=R-1;r>=0;r--)if(grid[r][col]===0){row=r;break;}
        if(row===-1)return;
        grid[row][col]=turn;render();
        if(checkWin(turn)){over=true;st.textContent=(turn===1?'Player 1 (Pink)':(vsAI?'AI (Cyan)':'Player 2 (Cyan)'))+' Wins!';return;}
        if(grid[0].every(v=>v!==0)){over=true;st.textContent='Draw Game!';return;}
        turn=turn===1?2:1;
        st.textContent=turn===1?'Player 1 Turn (Pink)':(vsAI?'AI is thinking...':'Player 2 Turn (Cyan)');
        if(vsAI&&turn===2)setTimeout(aiMove,320);
      }
      function aiMove(){
        const valid=[];for(let c=0;c<C;c++)if(grid[0][c]===0)valid.push(c);
        if(!valid.length)return;
        for(const p of[2,1])for(const c of valid){
          let r=R-1;while(grid[r][c]!==0)r--;
          grid[r][c]=p;const w=checkWin(p);grid[r][c]=0;if(w){drop(c);return;}
        }
        drop(valid.includes(3)?3:valid[Math.floor(Math.random()*valid.length)]);
      }
      document.getElementById('vsAi').onclick=e=>{vsAI=true;e.target.classList.add('active');document.getElementById('vs2p').classList.remove('active');reset();};
      document.getElementById('vs2p').onclick=e=>{vsAI=false;e.target.classList.add('active');document.getElementById('vsAi').classList.remove('active');reset();};
      document.getElementById('rst').onclick=reset;
      reset();
    </script></body></html>`
};

// Start App
init();