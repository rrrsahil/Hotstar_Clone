const featuredMovies = [
  {
    name: "Loki",
    des: "Loki is an American television series created by Michael Waldron for the streaming service Disney+.",
    image: "assets/images/hotstar_banner1.png",
  },
  {
    name: "Falcon and the Winter Soldier",
    des: "Falcon and the Winter Soldier is an American television series created for the streaming platform Disney+.",
    image: "assets/images/hotstar_banner2.png",
  },
  {
    name: "WandaVision",
    des: "WandaVision is an American television series created for the streaming service Disney+.",
    image: "assets/images/hotstar_banner3.png",
  },
  {
    name: "Raya and the Last Dragon",
    des: "Raya and the Last Dragon is an animated Disney film released in 2021.",
    image: "assets/images/hotstar_banner4.png",
  },
  {
    name: "Luca",
    des: "Luca is a Disney-Pixar animated film released in 2021.",
    image: "assets/images/hotstar_banner5.png",
  },
];

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2500);
}

// Hero Carousel
const carousel = document.getElementById("hero-carousel");
const dotsContainer = document.getElementById("carousel-dots");
const prevSlideBtn = document.getElementById("carousel-prev");
const nextSlideBtn = document.getElementById("carousel-next");
let currentSlide = 0;
let autoSlideTimer = null;

function initCarousel() {
  if (!carousel || !dotsContainer) return;

  featuredMovies.forEach((movie, index) => {
    const slide = document.createElement("div");
    slide.className = "slider";

    const content = document.createElement("div");
    content.className = "slide-content";

    const title = document.createElement("h1");
    title.className = "movie-title";
    title.textContent = movie.name;

    const desc = document.createElement("p");
    desc.className = "movie-des";
    desc.textContent = movie.des;

    content.append(title, desc);

    const img = document.createElement("img");
    img.src = movie.image;
    img.alt = movie.name;

    slide.append(content, img);
    carousel.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (index === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  prevSlideBtn?.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextSlideBtn?.addEventListener("click", () => goToSlide(currentSlide + 1));

  const carouselWrapper = carousel.closest(".carousel-container");
  carouselWrapper?.addEventListener("mouseenter", stopAutoSlide);
  carouselWrapper?.addEventListener("mouseleave", startAutoSlide);

  startAutoSlide();
}

function goToSlide(index) {
  const total = featuredMovies.length;
  currentSlide = ((index % total) + total) % total;
  carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

  const dots = dotsContainer.querySelectorAll(".carousel-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlideTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4000);
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
}

// Video Cards
const videoCards = document.querySelectorAll(".video-card");
videoCards.forEach((card) => {
  const video = card.querySelector(".card-video");
  if (!video) return;

  card.addEventListener("mouseenter", () => {
    video.play().catch(() => {});
  });

  card.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });

  card.addEventListener("click", () => {
    const target = card.dataset.filter;
    if (target && target !== "all") {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Movie Row Horizontal Scroll
document.querySelectorAll(".movies-list").forEach((list) => {
  const container = list.querySelector(".card-container");
  const preBtn = list.querySelector(".pre-btn");
  const nxtBtn = list.querySelector(".nxt-btn");
  if (!container) return;

  preBtn?.addEventListener("click", () => {
    container.scrollLeft -= container.clientWidth * 0.85;
  });

  nxtBtn?.addEventListener("click", () => {
    container.scrollLeft += container.clientWidth * 0.85;
  });
});

// Search Functionality
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const clearSearchBtn = document.getElementById("clear-search-btn");
const resetSearchBtn = document.getElementById("reset-search-btn");
const searchStatus = document.getElementById("search-status");
const searchStatusText = document.getElementById("search-status-text");
const movieSections = document.querySelectorAll("main .movies-section:not(#watchlist)");

function applySearch() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  if (clearSearchBtn) {
    clearSearchBtn.hidden = query.length === 0;
  }

  if (!query) {
    movieSections.forEach((section) => {
      section.hidden = false;
      section.querySelectorAll(".card").forEach((card) => {
        card.hidden = false;
      });
    });
    if (searchStatus) searchStatus.hidden = true;
    return;
  }

  let matchCount = 0;
  movieSections.forEach((section) => {
    let sectionMatches = 0;
    section.querySelectorAll(".card").forEach((card) => {
      const name = card.querySelector(".name")?.textContent.toLowerCase() || "";
      const des = card.querySelector(".des")?.textContent.toLowerCase() || "";
      const isMatch = name.includes(query) || des.includes(query);
      card.hidden = !isMatch;
      if (isMatch) {
        sectionMatches++;
        matchCount++;
      }
    });
    section.hidden = sectionMatches === 0;
  });

  if (searchStatus && searchStatusText) {
    searchStatus.hidden = false;
    searchStatusText.textContent =
      matchCount > 0
        ? `Showing ${matchCount} result${matchCount === 1 ? "" : "s"} for "${searchInput.value.trim()}"`
        : `No movies or shows found for "${searchInput.value.trim()}"`;
  }
}

function resetSearch() {
  if (searchInput) searchInput.value = "";
  applySearch();
}

searchInput?.addEventListener("input", applySearch);
searchBtn?.addEventListener("click", applySearch);
clearSearchBtn?.addEventListener("click", resetSearch);
resetSearchBtn?.addEventListener("click", resetSearch);

// Watchlist Management
const WATCHLIST_KEY = "hotstar_watchlist";
const watchlistCountEl = document.getElementById("watchlist-count");
const navWatchlistLink = document.getElementById("nav-watchlist");
const watchlistSection = document.getElementById("watchlist");
const watchlistGrid = document.getElementById("watchlist-grid");

function getWatchlist() {
  try {
    return JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveWatchlist(ids) {
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(ids));
}

function syncWatchlistUI() {
  const savedIds = getWatchlist();
  if (watchlistCountEl) {
    watchlistCountEl.textContent = String(savedIds.length);
  }

  document.querySelectorAll("main .movies-section:not(#watchlist) .card").forEach((card) => {
    const id = card.dataset.id;
    const btn = card.querySelector(".watchlist-btn");
    if (!id || !btn) return;
    const isAdded = savedIds.includes(id);
    btn.classList.toggle("added", isAdded);
    btn.textContent = isAdded ? "In Watchlist" : "Add to Watchlist";
  });

  renderWatchlistSection(savedIds);
}

function renderWatchlistSection(savedIds) {
  if (!watchlistGrid) return;
  watchlistGrid.innerHTML = "";

  if (savedIds.length === 0) {
    const empty = document.createElement("p");
    empty.className = "watchlist-empty";
    empty.textContent = "Your watchlist is empty. Hover over any movie card and click 'Add to Watchlist'.";
    watchlistGrid.appendChild(empty);
    return;
  }

  savedIds.forEach((id) => {
    const sourceCard = document.querySelector(`main .movies-section:not(#watchlist) .card[data-id="${id}"]`);
    if (!sourceCard) return;
    const clone = sourceCard.cloneNode(true);
    clone.hidden = false;
    const btn = clone.querySelector(".watchlist-btn");
    btn?.addEventListener("click", () => toggleWatchlist(id, clone.querySelector(".name")?.textContent || "Movie"));
    watchlistGrid.appendChild(clone);
  });
}

function toggleWatchlist(id, title) {
  const savedIds = getWatchlist();
  const idx = savedIds.indexOf(id);
  if (idx >= 0) {
    savedIds.splice(idx, 1);
    showToast(`Removed "${title}" from Watchlist`);
  } else {
    savedIds.push(id);
    showToast(`Added "${title}" to Watchlist`);
  }
  saveWatchlist(savedIds);
  syncWatchlistUI();
}

document.querySelectorAll("main .movies-section:not(#watchlist) .card").forEach((card) => {
  const id = card.dataset.id;
  const btn = card.querySelector(".watchlist-btn");
  const title = card.querySelector(".name")?.textContent || "Movie";
  if (!id || !btn) return;
  btn.addEventListener("click", () => toggleWatchlist(id, title));
});

navWatchlistLink?.addEventListener("click", (e) => {
  e.preventDefault();
  if (watchlistSection) {
    watchlistSection.hidden = false;
    watchlistSection.scrollIntoView({ behavior: "smooth" });
  }
});

// Login Modal
const loginBtn = document.getElementById("login-btn");
const loginModal = document.getElementById("login-modal");
const closeLoginModal = document.getElementById("close-login-modal");
const loginForm = document.getElementById("login-form");
const loginEmailInput = document.getElementById("login-email");

function openLoginModal() {
  if (!loginModal) return;
  loginModal.hidden = false;
  loginEmailInput?.focus();
}

function hideLoginModal() {
  if (!loginModal) return;
  loginModal.hidden = true;
}

loginBtn?.addEventListener("click", openLoginModal);
closeLoginModal?.addEventListener("click", hideLoginModal);
loginModal?.querySelector(".modal-backdrop")?.addEventListener("click", hideLoginModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && loginModal && !loginModal.hidden) {
    hideLoginModal();
  }
});

loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = loginEmailInput?.value.trim();
  if (!value) return;
  if (loginBtn) {
    loginBtn.textContent = value.length > 10 ? `${value.slice(0, 10)}...` : value;
  }
  hideLoginModal();
  showToast("Logged in successfully!");
});

// Initialize
initCarousel();
syncWatchlistUI();
