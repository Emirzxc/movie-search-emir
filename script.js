// =====================================================
// 1. Чистые JSON REST API (без ключей, с CORS, открываются прямо в браузере!)
// =====================================================
// 1) TVMaze REST API — каталог топовых сериалов и поиск (чистый JSON)
const TVMAZE_SHOWS_URL = "https://api.tvmaze.com/shows?page=0";
const TVMAZE_SEARCH_URL = "https://api.tvmaze.com/search/shows";

// 2) IMDb Open Search API — живой поиск фильмов и актёров с постерами Amazon/IMDb
const IMDB_SEARCH_URL = "https://imdb.iamidiotareyoutoo.com/search";

// 3) SampleAPIs Movies — открытая JSON-коллекция фильмов с постерами
const SAMPLE_MOVIES_URL = "https://api.sampleapis.com/movies/action-adventure";

const PAGE_SIZE = 18;

const STORAGE = {
  watchlist: "emirflix_watchlist",
  history: "emirflix_history",
  ratings: "emirflix_ratings"
};

// Проверенная стартовая коллекция культовых блокбастеров с реальными постерами IMDb CDN
const FEATURED_MOVIES = [
  {
    id: "tt0816692",
    title: "Interstellar",
    year: "2014",
    type: "movie",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    rating: "8.7",
    runtime: "169 мин",
    actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    country: "USA, UK",
    poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "Когда засуха и пыльные бури приводят человечество к продовольственному кризису, команда исследователей отправляется сквозь червоточину в космосе в поисках нового дома для людей.",
    externalUrl: "https://www.imdb.com/title/tt0816692/"
  },
  {
    id: "tt1375666",
    title: "Inception",
    year: "2010",
    type: "movie",
    genres: ["Action", "Sci-Fi", "Thriller"],
    rating: "8.8",
    runtime: "148 мин",
    actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    country: "USA, UK",
    poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX600_.jpg",
    plot: "Кобб — талантливый вор, лучший в опасном искусстве извлечения секретов из глубин подсознания во время сна. Теперь ему предстоит обратная задача — внедрить идею.",
    externalUrl: "https://www.imdb.com/title/tt1375666/"
  },
  {
    id: "tt0468569",
    title: "The Dark Knight",
    year: "2008",
    type: "movie",
    genres: ["Action", "Crime", "Drama"],
    rating: "9.0",
    runtime: "152 мин",
    actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
    country: "USA",
    poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX600_.jpg",
    plot: "Бэтмен поднимает ставки в войне с криминалом. С помощью лейтенанта Джима Гордона и прокурора Харви Дента он намерен очистить улицы Готэма, но сталкивается с гением хаоса — Джокером.",
    externalUrl: "https://www.imdb.com/title/tt0468569/"
  },
  {
    id: "tt15239678",
    title: "Dune: Part Two",
    year: "2024",
    type: "movie",
    genres: ["Sci-Fi", "Adventure", "Action"],
    rating: "8.5",
    runtime: "166 мин",
    actors: "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    country: "USA",
    poster: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "Пол Атрейдес объединяется с народом фременов на пустынной планете Арракис, чтобы отомстить заговорщикам, уничтожившим его семью, и предотвратить ужасное будущее.",
    externalUrl: "https://www.imdb.com/title/tt15239678/"
  },
  {
    id: "tt15398776",
    title: "Oppenheimer",
    year: "2023",
    type: "movie",
    genres: ["Drama", "Thriller"],
    rating: "8.3",
    runtime: "180 мин",
    actors: "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.",
    country: "USA, UK",
    poster: "https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "История жизни американского физика-теоретика Роберта Оппенгеймера, под руководством которого в годы Второй мировой войны разрабатывалось первое ядерное оружие.",
    externalUrl: "https://www.imdb.com/title/tt15398776/"
  },
  {
    id: "tt0133093",
    title: "The Matrix",
    year: "1999",
    type: "movie",
    genres: ["Action", "Sci-Fi"],
    rating: "8.7",
    runtime: "136 мин",
    actors: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    country: "USA",
    poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "Хакер Нео узнаёт от таинственных повстанцев, что реальность вокруг него — лишь иллюзия, созданная разумными машинами для порабощения человечества.",
    externalUrl: "https://www.imdb.com/title/tt0133093/"
  },
  {
    id: "tt6751668",
    title: "Parasite",
    year: "2019",
    type: "movie",
    genres: ["Drama", "Thriller", "Comedy"],
    rating: "8.5",
    runtime: "132 мин",
    actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    country: "South Korea",
    poster: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "Обычное корейское семейство Кимов живёт в сыром полуподвале, пока сыну не выпадает шанс устроиться репетитором в роскошный особняк богатой семьи Пак.",
    externalUrl: "https://www.imdb.com/title/tt6751668/"
  },
  {
    id: "tt9362722",
    title: "Spider-Man: Across the Spider-Verse",
    year: "2023",
    type: "movie",
    genres: ["Action", "Adventure", "Sci-Fi"],
    rating: "8.6",
    runtime: "140 мин",
    actors: "Shameik Moore, Hailee Steinfeld, Oscar Isaac",
    country: "USA",
    poster: "https://m.media-amazon.com/images/M/MV5BNThiZjA3MjItZGY5Ni00ZmJhLWEwN2EtOTBlYTA4Y2E0M2ZmXkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "Майлз Моралес отправляется в головокружительное путешествие по мультивселенной, где встречает целую команду Людей-Пауков, защищающих само существование миров.",
    externalUrl: "https://www.imdb.com/title/tt9362722/"
  },
  {
    id: "tt1877830",
    title: "The Batman",
    year: "2022",
    type: "movie",
    genres: ["Action", "Crime", "Drama"],
    rating: "7.8",
    runtime: "176 мин",
    actors: "Robert Pattinson, Zoë Kravitz, Jeffrey Wright",
    country: "USA",
    poster: "https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "После двух лет поисков правосудия на улицах Готэма Бэтмен выходит на след серийного убийцы Загадочника, оставляющего мрачные послания элите города.",
    externalUrl: "https://www.imdb.com/title/tt1877830/"
  },
  {
    id: "tt0111161",
    title: "The Shawshank Redemption",
    year: "1994",
    type: "movie",
    genres: ["Drama"],
    rating: "9.3",
    runtime: "142 мин",
    actors: "Tim Robbins, Morgan Freeman",
    country: "USA",
    poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX600_.jpg",
    plot: "Бухгалтер Энди Дюфрейн обвинён в убийстве, которого не совершал, и оказывается в тюрьме Шоушенк, где сила духа помогает ему сохранить надежду.",
    externalUrl: "https://www.imdb.com/title/tt0111161/"
  }
];

// =====================================================
// 2. DOM-элементы
// =====================================================
const $ = id => document.getElementById(id);

const logoHomeBtn = $("logoHomeBtn");
const searchForm = $("searchForm");
const searchInput = $("searchInput");
const clearSearchBtn = $("clearSearchBtn");
const luckyBtn = $("luckyBtn");
const watchlistBadge = $("watchlistBadge");

const heroBillboard = $("heroBillboard");
const heroBackdrop = $("heroBackdrop");
const heroTypeTag = $("heroTypeTag");
const heroTitle = $("heroTitle");
const heroMatch = $("heroMatch");
const heroYear = $("heroYear");
const heroGenre = $("heroGenre");
const heroOverview = $("heroOverview");
const heroMoreBtn = $("heroMoreBtn");
const heroListBtn = $("heroListBtn");
const heroListIcon = $("heroListIcon");
const heroListText = $("heroListText");

const genrePills = $("genrePills");
const sortSelect = $("sortSelect");
const historyStrip = $("historyStrip");
const historyChips = $("historyChips");
const clearHistoryBtn = $("clearHistoryBtn");
const statusBanner = $("statusBanner");

const homeRowsView = $("homeRowsView");
const top10Track = $("top10Track");
const moviesRowTrack = $("moviesRowTrack");
const seriesRowTrack = $("seriesRowTrack");

const gridView = $("gridView");
const gridTitle = $("gridTitle");
const gridSubtitle = $("gridSubtitle");
const watchlistTabs = $("watchlistTabs");
const watchlistStats = $("watchlistStats");
const catalogGrid = $("catalogGrid");
const emptyState = $("emptyState");
const emptyHeading = $("emptyHeading");
const emptyDesc = $("emptyDesc");
const loadMoreBtn = $("loadMoreBtn");

const modalOverlay = $("modalOverlay");
const modalCloseBtn = $("modalCloseBtn");
const modalContent = $("modalContent");
const toast = $("toast");

// =====================================================
// 3. Состояние
// =====================================================
const state = {
  view: "home", // home | movies | series | top | watchlist | search
  genre: "all",
  query: "",
  moviesPool: [...FEATURED_MOVIES],
  seriesPool: [],
  searchResults: [],
  heroItem: FEATURED_MOVIES[0],
  visibleCount: PAGE_SIZE,
  wlFilter: "all",
  openedItem: null
};

let watchlist = loadStorage(STORAGE.watchlist, []);
let history = loadStorage(STORAGE.history, []);
let myRatings = loadStorage(STORAGE.ratings, {});
let searchDebounce = null;
let toastTimer = null;

// =====================================================
// 4. Утилиты
// =====================================================
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);
}

function stripHtml(html) {
  return String(html ?? "").replace(/<[^>]*>/g, "").trim();
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function buildFallbackBox(title, year) {
  return `
    <div class="nf-fallback">
      <span class="nf-fallback-logo">E</span>
      <span class="nf-fallback-title">${escapeHtml(title)}</span>
      <span style="font-size:0.75rem;color:#aaa;">${escapeHtml(year || "")}</span>
    </div>
  `;
}

// Безопасная вставка постера с автоматической заглушкой при ошибке загрузки картинки
function renderPosterImg(item) {
  if (!item.poster) return buildFallbackBox(item.title, item.year);
  const safeTitle = escapeHtml(item.title).replace(/'/g, "");
  const safeYear = escapeHtml(item.year || "");
  return `
    <img
      src="${escapeHtml(item.poster)}"
      alt="${escapeHtml(item.title)}"
      loading="lazy"
      onerror="this.parentElement.innerHTML='<div class=\\'nf-fallback\\'><span class=\\'nf-fallback-logo\\'>E</span><span class=\\'nf-fallback-title\\'>${safeTitle}</span><span style=\\'font-size:0.75rem;color:#aaa;\\'>${safeYear}</span></div>'"
    />
  `;
}

// =====================================================
// 5. Загрузка данных из открытых JSON API
// =====================================================
function normalizeTvmazeShow(show) {
  const poster = (show.image && (show.image.original || show.image.medium)) || "";
  const posterThumb = (show.image && (show.image.medium || show.image.original)) || "";
  const rating = show.rating && show.rating.average ? String(show.rating.average) : "8.1";
  const year = show.premiered ? show.premiered.slice(0, 4) : "2022";
  const imdbUrl = show.externals && show.externals.imdb
    ? `https://www.imdb.com/title/${show.externals.imdb}/`
    : show.url || "";

  return {
    id: `tv_${show.id}`,
    title: show.name,
    year,
    type: "series",
    genres: show.genres && show.genres.length ? show.genres : ["Drama"],
    rating,
    runtime: show.averageRuntime ? `${show.averageRuntime} мин / серия` : "45 мин",
    actors: (show.network && show.network.name) || (show.webChannel && show.webChannel.name) || "TV Series",
    country: (show.network && show.network.country && show.network.country.name) || "USA",
    poster: posterThumb,
    backdrop: poster,
    plot: stripHtml(show.summary) || "Увлекательный сериал с высоким зрительским рейтингом.",
    externalUrl: imdbUrl
  };
}

async function loadInitialCatalog() {
  // 1) Мгновенно отрисовываем стартовые блокбастеры, чтобы экран сразу был живым
  updateHero(FEATURED_MOVIES[3]); // Dune: Part Two
  renderEverything();

  // 2) Параллельно подгружаем реальные сериалы из TVMaze API и фильмы из SampleAPIs
  const [tvRes, sampleRes] = await Promise.allSettled([
    fetch(TVMAZE_SHOWS_URL).then(r => (r.ok ? r.json() : [])),
    fetch(SAMPLE_MOVIES_URL).then(r => (r.ok ? r.json() : []))
  ]);

  if (tvRes.status === "fulfilled" && Array.isArray(tvRes.value)) {
    const topShows = tvRes.value
      .filter(s => s.image && (s.image.medium || s.image.original))
      .sort((a, b) => ((b.rating && b.rating.average) || 0) - ((a.rating && a.rating.average) || 0))
      .slice(0, 40)
      .map(normalizeTvmazeShow);

    state.seriesPool = topShows;
  }

  if (sampleRes.status === "fulfilled" && Array.isArray(sampleRes.value)) {
    const existingTitles = new Set(state.moviesPool.map(m => m.title.toLowerCase()));
    const extraMovies = sampleRes.value
      .filter(m => m && m.title && m.posterURL && !existingTitles.has(m.title.toLowerCase()))
      .slice(0, 24)
      .map(m => ({
        id: m.imdbId || `sample_${m.id}`,
        title: m.title,
        year: "2018",
        type: "movie",
        genres: ["Action", "Adventure"],
        rating: (7.4 + (Number(m.id || 1) % 15) / 10).toFixed(1),
        runtime: "128 мин",
        actors: "Голливудский актёрский состав",
        country: "USA",
        poster: m.posterURL,
        plot: `Динамичный приключенческий фильм «${m.title}» из коллекции мирового кинематографа.`,
        externalUrl: m.imdbId ? `https://www.imdb.com/title/${m.imdbId}/` : ""
      }));

    state.moviesPool = [...FEATURED_MOVIES, ...extraMovies];
  }

  renderEverything();
}

// Живой поиск по обоим JSON API (IMDb Open Search + TVMaze Search)
async function performLiveSearch(query) {
  state.query = query;
  state.view = "search";
  state.visibleCount = PAGE_SIZE;
  updateActiveNav("search");

  gridTitle.textContent = `Поиск: «${query}»`;
  gridSubtitle.textContent = "Ищем фильмы и сериалы в открытых базах...";
  homeRowsView.classList.add("hidden");
  heroBillboard.classList.add("hidden");
  gridView.classList.remove("hidden");
  watchlistTabs.classList.add("hidden");
  watchlistStats.classList.add("hidden");

  const qLower = query.toLowerCase();
  const localMatches = [...state.moviesPool, ...state.seriesPool].filter(item =>
    item.title.toLowerCase().includes(qLower)
  );

  const [imdbRes, tvmazeRes] = await Promise.allSettled([
    fetch(`${IMDB_SEARCH_URL}?q=${encodeURIComponent(query)}`).then(r => (r.ok ? r.json() : null)),
    fetch(`${TVMAZE_SEARCH_URL}?q=${encodeURIComponent(query)}`).then(r => (r.ok ? r.json() : []))
  ]);

  const apiMovies = [];
  if (imdbRes.status === "fulfilled" && imdbRes.value) {
    const rawList = Array.isArray(imdbRes.value.description)
      ? imdbRes.value.description
      : Array.isArray(imdbRes.value.results)
        ? imdbRes.value.results
        : [];

    rawList.forEach(entry => {
      const title = entry["#TITLE"];
      const id = entry["#IMDB_ID"] || entry["#ID"];
      const poster = entry["#IMG_POSTER"] || "";
      if (!title || !id) return;

      apiMovies.push({
        id,
        title,
        year: String(entry["#YEAR"] || "2021"),
        type: "movie",
        genres: ["Movie", "Drama"],
        rating: "8.0",
        runtime: "125 мин",
        actors: entry["#ACTORS"] || "Актёрский состав IMDb",
        country: "International",
        poster,
        plot: entry["#ACTORS"]
          ? `В главных ролях: ${entry["#ACTORS"]}. Релиз из глобальной базы IMDb.`
          : "Фильм из международного каталога IMDb.",
        externalUrl: entry["#IMDB_URL"] || `https://www.imdb.com/title/${id}/`
      });
    });
  }

  const apiSeries = [];
  if (tvmazeRes.status === "fulfilled" && Array.isArray(tvmazeRes.value)) {
    tvmazeRes.value.forEach(item => {
      if (item && item.show) {
        apiSeries.push(normalizeTvmazeShow(item.show));
      }
    });
  }

  // Объединяем без дублей по названию, ставя карточки с постерами выше
  const seen = new Set();
  const merged = [];
  [...localMatches, ...apiMovies, ...apiSeries].forEach(item => {
    const key = `${item.title.toLowerCase()}_${item.year}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(item);
    }
  });

  merged.sort((a, b) => Number(Boolean(b.poster)) - Number(Boolean(a.poster)));
  state.searchResults = merged;

  renderGridMode();
}

// =====================================================
// 6. Отрисовка Hero-баннера, полок Netflix и сетки
// =====================================================
function updateHero(item) {
  if (!item) return;
  state.heroItem = item;

  const bgImage = item.backdrop || item.poster;
  heroBackdrop.style.backgroundImage = bgImage ? `url("${bgImage}")` : "none";
  heroTypeTag.textContent = item.type === "series" ? "ХИТОВЫЙ СЕРИАЛ" : "ФИЛЬМ ДНЯ • ТОП-10";
  heroTitle.textContent = item.title;

  const matchPct = Math.min(99, Math.max(88, Math.round(Number(item.rating || 8.5) * 11)));
  heroMatch.textContent = `${matchPct}% совпадение`;
  heroYear.textContent = item.year;
  heroGenre.textContent = (item.genres || []).slice(0, 3).join(" • ");
  heroOverview.textContent = item.plot;

  syncHeroListButton();
}

function syncHeroListButton() {
  if (!state.heroItem) return;
  const inList = watchlist.some(w => w.id === state.heroItem.id);
  heroListBtn.classList.toggle("in-list", inList);
  heroListIcon.textContent = inList ? "✓" : "＋";
  heroListText.textContent = inList ? "В моём списке" : "Мой список";
}

function filterAndSortList(list) {
  let out = [...list];

  if (state.genre !== "all") {
    const gLower = state.genre.toLowerCase();
    out = out.filter(item =>
      (item.genres || []).some(g => g.toLowerCase().includes(gLower) || (gLower === "sci-fi" && g.toLowerCase().includes("science")))
    );
  }

  const sortMode = sortSelect.value;
  if (sortMode === "rating") {
    out.sort((a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0));
  } else if (sortMode === "year-desc") {
    out.sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));
  } else if (sortMode === "year-asc") {
    out.sort((a, b) => (parseInt(a.year, 10) || 0) - (parseInt(b.year, 10) || 0));
  } else if (sortMode === "title") {
    out.sort((a, b) => a.title.localeCompare(b.title));
  }

  return out;
}

function createCardHtml(item) {
  const saved = watchlist.find(w => w.id === item.id);
  const genreLabel = (item.genres && item.genres[0]) || (item.type === "series" ? "Сериал" : "Фильм");
  return `
    <article class="nf-card" data-id="${escapeHtml(item.id)}">
      <div class="nf-poster-box">
        ${renderPosterImg(item)}
        <span class="nf-n-badge">E</span>
        ${item.rating ? `<span class="nf-rating-pill">★ ${escapeHtml(item.rating)}</span>` : ""}
        ${saved && saved.watched ? '<span class="nf-watched-pill">✓ Просмотрено</span>' : ""}
        <button
          class="nf-add-btn ${saved ? "saved" : ""}"
          data-add="${escapeHtml(item.id)}"
          type="button"
          title="${saved ? "Убрать из списка" : "В мой список"}"
        >${saved ? "✓" : "＋"}</button>
      </div>
      <div class="nf-card-body">
        <h3 class="nf-card-title">${escapeHtml(item.title)}</h3>
        <div class="nf-card-sub">
          <span>${escapeHtml(item.year)}</span>
          <span class="nf-card-genre">${escapeHtml(genreLabel)}</span>
        </div>
      </div>
    </article>
  `;
}

function renderHomeShelves() {
  heroBillboard.classList.remove("hidden");
  homeRowsView.classList.remove("hidden");
  gridView.classList.add("hidden");

  const combinedTop = filterAndSortList([...FEATURED_MOVIES.slice(0, 6), ...state.seriesPool.slice(0, 6)]).slice(0, 10);
  top10Track.innerHTML = combinedTop
    .map(
      (item, idx) => `
      <div class="top10-card" data-id="${escapeHtml(item.id)}">
        <span class="top10-rank">${idx + 1}</span>
        <div class="top10-poster">
          ${renderPosterImg(item)}
        </div>
      </div>
    `
    )
    .join("");

  const moviesFiltered = filterAndSortList(state.moviesPool).slice(0, 14);
  moviesRowTrack.innerHTML = moviesFiltered.map(createCardHtml).join("");

  const seriesFiltered = filterAndSortList(state.seriesPool).slice(0, 14);
  seriesRowTrack.innerHTML = seriesFiltered.length
    ? seriesFiltered.map(createCardHtml).join("")
    : '<p style="color:#808080;font-size:0.9rem;">Загружаем сериалы из TVMaze API...</p>';
}

function renderGridMode() {
  homeRowsView.classList.add("hidden");
  gridView.classList.remove("hidden");

  const isWatchlist = state.view === "watchlist";
  heroBillboard.classList.toggle("hidden", isWatchlist || state.view === "search");
  watchlistTabs.classList.toggle("hidden", !isWatchlist);
  watchlistStats.classList.toggle("hidden", !isWatchlist);

  let sourceList = [];

  if (state.view === "movies") {
    gridTitle.textContent = "Фильмы и блокбастеры";
    gridSubtitle.textContent = "Полнометражное кино";
    sourceList = filterAndSortList(state.moviesPool);
  } else if (state.view === "series") {
    gridTitle.textContent = "Сериалы";
    gridSubtitle.textContent = "Каталог сериалов TVMaze REST API";
    sourceList = filterAndSortList(state.seriesPool);
  } else if (state.view === "top") {
    gridTitle.textContent = "Топ высокого рейтинга";
    gridSubtitle.textContent = "Лучшие оценки зрителей и критиков";
    sourceList = filterAndSortList([...state.moviesPool, ...state.seriesPool]).filter(
      i => parseFloat(i.rating || "0") >= 8.2
    );
  } else if (state.view === "watchlist") {
    gridTitle.textContent = "Мой список";
    gridSubtitle.textContent = "Сохранённые фильмы и сериалы на вечер";
    renderWatchlistStats();
    sourceList = watchlist.filter(item => {
      if (state.wlFilter === "watched") return item.watched;
      if (state.wlFilter === "towatch") return !item.watched;
      return true;
    });
    sourceList = filterAndSortList(sourceList);
  } else if (state.view === "search") {
    sourceList = filterAndSortList(state.searchResults);
    gridTitle.textContent = `Результаты по запросу «${state.query}»`;
    gridSubtitle.textContent = `Найдено совпадений: ${sourceList.length}`;
  }

  const visible = sourceList.slice(0, state.visibleCount);
  catalogGrid.innerHTML = visible.map(createCardHtml).join("");

  const isEmpty = sourceList.length === 0;
  emptyState.classList.toggle("hidden", !isEmpty);
  if (isEmpty) {
    emptyHeading.textContent = isWatchlist ? "В вашем списке пока пусто" : "Ничего не найдено";
    emptyDesc.textContent = isWatchlist
      ? "Нажмите кнопку «＋» на любом постере или баннере, чтобы добавить фильм в «Мой список»."
      : "Попробуйте выбрать «Все жанры» или ввести другое название на английском.";
  }

  loadMoreBtn.classList.toggle("hidden", visible.length >= sourceList.length);
}

function renderWatchlistStats() {
  const total = watchlist.length;
  const done = watchlist.filter(w => w.watched).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  watchlistStats.innerHTML = `
    <div class="stat-card">
      <span class="stat-num">${total}</span>
      <span class="stat-lbl">Всего в списке</span>
    </div>
    <div class="stat-card">
      <span class="stat-num">${total - done}</span>
      <span class="stat-lbl">Осталось посмотреть</span>
    </div>
    <div class="stat-card">
      <span class="stat-num">${pct}%</span>
      <span class="stat-lbl">Просмотрено (${done})</span>
      <div class="stat-bar"><div class="stat-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}

function renderEverything() {
  watchlistBadge.textContent = watchlist.length;
  syncHeroListButton();

  if (state.view === "home" && state.genre === "all") {
    renderHomeShelves();
  } else if (state.view === "home" && state.genre !== "all") {
    // Если выбран конкретный жанр на главной — показываем удобную сетку по этому жанру
    homeRowsView.classList.add("hidden");
    gridView.classList.remove("hidden");
    watchlistTabs.classList.add("hidden");
    watchlistStats.classList.add("hidden");

    const filtered = filterAndSortList([...state.moviesPool, ...state.seriesPool]);
    gridTitle.textContent = `Жанр: ${document.querySelector(".genre-pill.active")?.textContent || state.genre}`;
    gridSubtitle.textContent = `Найдено: ${filtered.length}`;
    catalogGrid.innerHTML = filtered.slice(0, state.visibleCount).map(createCardHtml).join("");
    emptyState.classList.toggle("hidden", filtered.length > 0);
    loadMoreBtn.classList.toggle("hidden", state.visibleCount >= filtered.length);
  } else {
    renderGridMode();
  }
}

// =====================================================
// 7. Избранное, История поиска и Модальное окно Netflix
// =====================================================
function findAnyItem(id) {
  return (
    [...state.moviesPool, ...state.seriesPool, ...state.searchResults, ...watchlist].find(
      item => item && item.id === id
    ) || null
  );
}

function toggleMyList(item) {
  const exists = watchlist.some(w => w.id === item.id);
  if (exists) {
    watchlist = watchlist.filter(w => w.id !== item.id);
    showToast(`«${item.title}» удалён из списка`);
  } else {
    watchlist.unshift({ ...item, watched: false });
    showToast(`«${item.title}» добавлен в Мой список`);
  }
  saveStorage(STORAGE.watchlist, watchlist);
  renderEverything();
}

function toggleWatchedStatus(id) {
  const found = watchlist.find(w => w.id === id);
  if (!found) return;
  found.watched = !found.watched;
  saveStorage(STORAGE.watchlist, watchlist);
  showToast(found.watched ? "Отмечено как просмотренное" : "Возвращено в список к просмотру");
  renderEverything();
}

function addSearchHistory(query) {
  history = [query, ...history.filter(q => q.toLowerCase() !== query.toLowerCase())].slice(0, 6);
  saveStorage(STORAGE.history, history);
  renderHistoryChips();
}

function renderHistoryChips() {
  historyStrip.classList.toggle("hidden", history.length === 0);
  historyChips.innerHTML = history
    .map(q => `<button class="history-chip" data-q="${escapeHtml(q)}" type="button">${escapeHtml(q)}</button>`)
    .join("");
}

function openModal(item) {
  state.openedItem = item;
  modalOverlay.classList.remove("hidden");
  document.body.classList.add("modal-open");
  renderModalHtml(item);
}

function renderModalHtml(item) {
  const saved = watchlist.find(w => w.id === item.id);
  const myStar = myRatings[item.id] || 0;
  const bg = item.backdrop || item.poster || "";
  const matchPct = Math.min(99, Math.max(88, Math.round(Number(item.rating || 8.4) * 11)));

  modalContent.innerHTML = `
    <div class="modal-hero-banner" style="${bg ? `background-image:url('${escapeHtml(bg)}')` : "background:#222"}">
      <div class="modal-hero-title-wrap">
        <div class="hero-series-tag">
          <span class="n-symbol">E</span>
          <span>${item.type === "series" ? "СЕРИАЛ" : "ПОЛНОМЕТРАЖНЫЙ ФИЛЬМ"}</span>
        </div>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(item.title)}</h2>
      </div>
    </div>

    <div class="modal-body-grid">
      <div class="modal-poster-thumb">
        ${renderPosterImg(item)}
      </div>

      <div class="modal-details-col">
        <div class="modal-meta-line">
          <span class="match-score">${matchPct}% совпадение</span>
          <span>${escapeHtml(item.year)}</span>
          <span class="age-badge">16+</span>
          ${item.runtime ? `<span>${escapeHtml(item.runtime)}</span>` : ""}
          ${item.rating ? `<span style="color:var(--nf-gold)">★ ${escapeHtml(item.rating)}</span>` : ""}
        </div>

        <div class="modal-tags">
          ${(item.genres || []).map(g => `<span class="modal-tag">${escapeHtml(g)}</span>`).join("")}
        </div>

        <p class="modal-plot">${escapeHtml(item.plot)}</p>

        <div class="modal-extra-info">
          ${item.actors ? `<div><strong>${item.type === "series" ? "Канал / Студия:" : "В ролях:"}</strong> ${escapeHtml(item.actors)}</div>` : ""}
          ${item.country ? `<div><strong>Страна:</strong> ${escapeHtml(item.country)}</div>` : ""}
        </div>

        <div class="user-rating-row">
          <span style="font-size:0.84rem;color:var(--nf-text-muted);">Моя оценка:</span>
          <div>
            ${[1, 2, 3, 4, 5]
              .map(n => `<button class="star-btn ${n <= myStar ? "active" : ""}" data-star="${n}" type="button">★</button>`)
              .join("")}
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn-red" id="modalToggleListBtn" type="button">
            ${saved ? "✓ В моём списке" : "＋ Мой список"}
          </button>
          ${saved ? `
            <button class="btn-dark ${saved.watched ? "watched" : ""}" id="modalWatchedBtn" type="button">
              ${saved.watched ? "✓ Просмотрено" : "👁 Отметить просмотренным"}
            </button>
          ` : ""}
          ${item.externalUrl ? `
            <a class="btn-dark" href="${escapeHtml(item.externalUrl)}" target="_blank" rel="noopener noreferrer">
              Открыть на IMDb ↗
            </a>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  document.body.classList.remove("modal-open");
  state.openedItem = null;
}

// =====================================================
// 8. Обработчики событий
// =====================================================
function updateActiveNav(viewName) {
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
}

document.querySelector(".nav-links").addEventListener("click", event => {
  const btn = event.target.closest(".nav-link");
  if (!btn) return;

  state.view = btn.dataset.view;
  state.visibleCount = PAGE_SIZE;
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  updateActiveNav(state.view);
  renderEverything();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

logoHomeBtn.addEventListener("click", event => {
  event.preventDefault();
  state.view = "home";
  state.genre = "all";
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  document.querySelectorAll(".genre-pill").forEach(p => p.classList.toggle("active", p.dataset.genre === "all"));
  updateActiveNav("home");
  renderEverything();
});

document.querySelectorAll(".row-more-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.jump;
    state.visibleCount = PAGE_SIZE;
    updateActiveNav(state.view);
    renderEverything();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Живой поиск при вводе + по Enter
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim();
  clearSearchBtn.classList.toggle("hidden", q.length === 0);
  clearTimeout(searchDebounce);

  if (q.length === 0) {
    state.view = "home";
    updateActiveNav("home");
    renderEverything();
    return;
  }

  if (q.length >= 2) {
    searchDebounce = setTimeout(() => {
      performLiveSearch(q);
    }, 380);
  }
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const q = searchInput.value.trim();
  if (q.length < 2) {
    showToast("Введите минимум 2 символа");
    return;
  }
  clearTimeout(searchDebounce);
  addSearchHistory(q);
  performLiveSearch(q);
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  state.view = "home";
  updateActiveNav("home");
  renderEverything();
});

historyChips.addEventListener("click", event => {
  const chip = event.target.closest(".history-chip");
  if (!chip) return;
  searchInput.value = chip.dataset.q;
  clearSearchBtn.classList.remove("hidden");
  performLiveSearch(chip.dataset.q);
});

clearHistoryBtn.addEventListener("click", () => {
  history = [];
  saveStorage(STORAGE.history, history);
  renderHistoryChips();
});

genrePills.addEventListener("click", event => {
  const pill = event.target.closest(".genre-pill");
  if (!pill) return;
  document.querySelectorAll(".genre-pill").forEach(p => p.classList.remove("active"));
  pill.classList.add("active");
  state.genre = pill.dataset.genre;
  state.visibleCount = PAGE_SIZE;
  renderEverything();
});

sortSelect.addEventListener("change", renderEverything);

loadMoreBtn.addEventListener("click", () => {
  state.visibleCount += PAGE_SIZE;
  renderEverything();
});

watchlistTabs.addEventListener("click", event => {
  const tab = event.target.closest(".wl-tab");
  if (!tab) return;
  document.querySelectorAll(".wl-tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  state.wlFilter = tab.dataset.wl;
  renderEverything();
});

// Случайный фильм / сериал на вечер
luckyBtn.addEventListener("click", () => {
  const pool = [...state.moviesPool, ...state.seriesPool].filter(i => i.poster);
  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  updateHero(pick);
  openModal(pick);
});

heroMoreBtn.addEventListener("click", () => {
  if (state.heroItem) openModal(state.heroItem);
});

heroListBtn.addEventListener("click", () => {
  if (state.heroItem) toggleMyList(state.heroItem);
});

// Делегирование кликов по всем полкам и сетке
[top10Track, moviesRowTrack, seriesRowTrack, catalogGrid].forEach(container => {
  container.addEventListener("click", event => {
    const addBtn = event.target.closest(".nf-add-btn");
    if (addBtn) {
      event.stopPropagation();
      const item = findAnyItem(addBtn.dataset.add);
      if (item) toggleMyList(item);
      return;
    }

    const card = event.target.closest("[data-id]");
    if (card) {
      const item = findAnyItem(card.dataset.id);
      if (item) openModal(item);
    }
  });
});

modalContent.addEventListener("click", event => {
  const item = state.openedItem;
  if (!item) return;

  if (event.target.closest("#modalToggleListBtn")) {
    toggleMyList(item);
    renderModalHtml(item);
  } else if (event.target.closest("#modalWatchedBtn")) {
    toggleWatchedStatus(item.id);
    renderModalHtml(item);
  } else {
    const star = event.target.closest(".star-btn");
    if (!star) return;
    const val = Number(star.dataset.star);
    myRatings[item.id] = myRatings[item.id] === val ? 0 : val;
    saveStorage(STORAGE.ratings, myRatings);
    showToast(myRatings[item.id] ? `Ваша оценка: ${val} ★` : "Оценка удалена");
    renderModalHtml(item);
  }
});

modalCloseBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", event => {
  if (event.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modalOverlay.classList.contains("hidden")) {
    closeModal();
  }
  const typing = ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName);
  if (event.key === "/" && !typing) {
    event.preventDefault();
    searchInput.focus();
  }
});

// =====================================================
// 9. Старт приложения
// =====================================================
renderHistoryChips();
loadInitialCatalog();
