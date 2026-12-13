const REVOLUT_PAYMENT_URL = "https://revolut.me/jnathan34/pocket/DhbONnJ7pb";
const BANK_ACCOUNT_NUMBER = "06652300";
const BANK_SORT_CODE = "23-01-63";
const PLEX_STATUS_URL = "https://kuma.plexpoint.uk/api/badge/3/status";
const PLEX_UPTIME_URL = "https://kuma.plexpoint.uk/api/badge/3/uptime";
const PLEX_STATUS_REFRESH_MS = 30_000;

let plexLibraryCounts = { movies: 1_193, shows: 252 };
let plexLibraryCountsRequested = false;
let plexStatusState = { value: "Checking…", label: "Plex status" };
let plexStatusRequestInFlight = false;
let plexStatusHasLoaded = false;
let plexShows = null;
let plexShowsLoadPromise = null;
let plexShowsError = null;
let activePlexLibraryTab = "movies";
const plexLibraryChoices = [
  { value: "movies", label: "Movies" },
  { value: "shows", label: "Shows" },
  { value: "anime-movies", label: "Anime Movies" },
  { value: "anime-shows", label: "Anime Shows" },
];
const plexShowsFilters = { query: "", genre: "all", sort: "library" };
const plexAnimeLibraries = {
  "anime-movies": {
    label: "Anime Movies",
    singularLabel: "anime movie",
    mediaType: "movie",
    endpoint: "/api/plex/anime-movies",
    items: null,
    loadPromise: null,
    error: null,
    filters: { query: "", genre: "all", sort: "library" },
  },
  "anime-shows": {
    label: "Anime Shows",
    singularLabel: "anime show",
    mediaType: "show",
    endpoint: "/api/plex/anime-shows",
    items: null,
    loadPromise: null,
    error: null,
    filters: { query: "", genre: "all", sort: "library" },
  },
};

function formatHomepageLibraryCount(count, label) {
  if (typeof count !== "number" || !Number.isFinite(count) || count < 0) return null;
  if (label === "Movies" && count >= 1_000) {
    const thousands = Math.floor(count / 100) / 10;
    return `${thousands.toFixed(1).replace(/\.0$/, "")}k+`;
  }

  const increment = label === "Shows" ? 50 : 100;
  if (count < increment) return `${Math.floor(count)}+`;
  return `${Math.floor(count / increment) * increment}+`;
}

function updateLibraryCounts(container) {
  if (!container || !plexLibraryCounts) return;

  for (const [label, count] of [
    ["Movies", plexLibraryCounts.movies],
    ["Shows", plexLibraryCounts.shows],
  ]) {
    const card =
      container.querySelector(`[data-testid="library-stat-${label.toLowerCase()}"]`) ||
      [...container.querySelectorAll(".glass-card")].find((element) =>
        [...element.children].some((child) => child.textContent?.trim() === label),
      );
    const labelElement = [...(card?.children || [])].find(
      (child) => child.textContent?.trim() === label,
    );
    const formattedCount = formatHomepageLibraryCount(count, label);
    if (
      labelElement?.previousElementSibling &&
      formattedCount &&
      labelElement.previousElementSibling.textContent !== formattedCount
    ) {
      labelElement.previousElementSibling.textContent = formattedCount;
    }
  }
}

function updateHomepageLibraryCounts() {
  updateLibraryCounts(document.querySelector('[data-testid="hero-section"]'));
  updateLibraryCounts(document.querySelector('[data-testid="plex-collection-section"]'));
}

function updateNavigationBrand() {
  const logoButton = document.querySelector('[data-testid="logo-button"]');
  if (!logoButton) return;

  const title = [...logoButton.querySelectorAll("span")].find(
    (element) => element.textContent?.trim() === "Plex Point",
  );
  if (title) title.textContent = "PlexPoint";

  const logo = logoButton.querySelector('img[alt="Plex Point Logo"]');
  if (logo) logo.alt = "PlexPoint Logo";
}

async function loadHomepageLibraryCounts() {
  if (plexLibraryCountsRequested) return;
  plexLibraryCountsRequested = true;

  try {
    const response = await fetch("/api/plex/counts");
    if (!response.ok) return;

    const counts = await response.json();
    if (!counts || typeof counts !== "object") return;

    plexLibraryCounts = {
      movies:
        typeof counts.movies === "number" && Number.isFinite(counts.movies)
          ? counts.movies
          : plexLibraryCounts.movies,
      shows:
        typeof counts.shows === "number" && Number.isFinite(counts.shows)
          ? counts.shows
          : plexLibraryCounts.shows,
    };
    updateHomepageLibraryCounts();
  } catch {
    // Keep the bundled fallback values when Plex is temporarily unavailable.
  }
}

function findHomepageStatusCard() {
  const homepage = document.querySelector('[data-testid="hero-section"]');
  if (!homepage) return null;

  const existing = homepage.querySelector("[data-plex-status-card]");
  if (existing) return existing;

  const card = [...homepage.querySelectorAll(".glass-card")].find((element) =>
    [...element.children].some((child) => child.textContent?.trim() === "Uptime"),
  );
  if (card) card.dataset.plexStatusCard = "true";
  return card || null;
}

function findPlexLibraryStatusCard() {
  const library = document.querySelector('[data-testid="plex-collection-section"]');
  if (!library) return null;

  const card =
    library.querySelector('[data-testid="library-stat-uptime"]') ||
    library.querySelector("[data-plex-library-status-card]");
  if (card) card.dataset.plexLibraryStatusCard = "true";
  return card || null;
}

function updateHomepagePlexStatus() {
  for (const card of [findHomepageStatusCard(), findPlexLibraryStatusCard()].filter(Boolean)) {
    const textElements = [...card.children].filter((child) => child.matches("div"));
    const valueElement = textElements.at(-2);
    const labelElement = textElements.at(-1);

    if (valueElement && valueElement.textContent !== plexStatusState.value) {
      valueElement.textContent = plexStatusState.value;
    }
    if (labelElement && labelElement.textContent !== plexStatusState.label) {
      labelElement.textContent = plexStatusState.label;
    }
  }
}

function setHomepagePlexStatus(value, label) {
  plexStatusState = { value, label };
  updateHomepagePlexStatus();
}

function textFromKumaBadge(svg) {
  const documentFromSvg = new DOMParser().parseFromString(svg, "image/svg+xml");
  return (
    documentFromSvg.documentElement.getAttribute("aria-label") ||
    documentFromSvg.documentElement.textContent ||
    ""
  ).replace(/\s+/g, " ").trim();
}

async function refreshHomepagePlexStatus() {
  if (plexStatusRequestInFlight) return;
  plexStatusRequestInFlight = true;
  if (!plexStatusHasLoaded) setHomepagePlexStatus("Checking…", "Plex status");

  try {
    const [statusResponse, uptimeResponse] = await Promise.all([
      fetch(PLEX_STATUS_URL, { cache: "no-store" }),
      fetch(PLEX_UPTIME_URL, { cache: "no-store" }),
    ]);
    if (!statusResponse.ok || !uptimeResponse.ok) throw new Error("Kuma badge request failed");

    const [statusSvg, uptimeSvg] = await Promise.all([
      statusResponse.text(),
      uptimeResponse.text(),
    ]);
    const statusText = textFromKumaBadge(statusSvg).toLowerCase();
    const uptimeText = textFromKumaBadge(uptimeSvg);
    const uptimePercent = uptimeText.match(/(\d+(?:\.\d+)?)\s*%/)?.[1];

    if (statusText.includes("maintenance")) {
      setHomepagePlexStatus("Maintenance", "Plex status");
    } else if (statusText.includes("down") || statusText.includes("offline")) {
      setHomepagePlexStatus("Offline", "Plex status");
    } else if (statusText.includes("up") || statusText.includes("online")) {
      setHomepagePlexStatus(uptimePercent ? `${uptimePercent}%` : "Online", "Uptime");
    } else if (uptimePercent) {
      setHomepagePlexStatus(`${uptimePercent}%`, "Uptime");
    } else {
      setHomepagePlexStatus("Status", "Unavailable");
    }
    plexStatusHasLoaded = true;
  } catch {
    setHomepagePlexStatus("Status", "Unavailable");
  } finally {
    plexStatusRequestInFlight = false;
  }
}

function createPlexElement(tagName, { className = "", text = "", attributes = {} } = {}) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text) element.textContent = text;
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

function normalizePlexShow(item) {
  if (!item || typeof item !== "object") return null;
  const id = String(item.id ?? "").trim();
  const title = String(item.title ?? "").trim();
  if (!id || !title) return null;

  const numberOrNull = (value) => {
    if (value == null || value === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  };

  return {
    id,
    title,
    year: numberOrNull(item.year),
    rating: numberOrNull(item.rating),
    seasons: numberOrNull(item.seasons),
    durationMinutes: numberOrNull(item.durationMinutes),
    posterPath: typeof item.posterPath === "string" ? item.posterPath : null,
    posterUrl: typeof item.posterUrl === "string" ? item.posterUrl : null,
    summary: typeof item.summary === "string" ? item.summary.trim() : "",
    contentRating:
      typeof item.contentRating === "string" ? item.contentRating.trim() : "",
    studio: typeof item.studio === "string" ? item.studio.trim() : "",
    genres: Array.isArray(item.genres)
      ? item.genres.filter((genre) => typeof genre === "string" && genre.trim())
      : [],
  };
}

function plexShowPosterUrl(show) {
  if (show.posterUrl) return show.posterUrl;
  if (!show.posterPath) return null;
  if (/^https?:\/\//i.test(show.posterPath) || show.posterPath.startsWith("/plex-posters/")) {
    return show.posterPath;
  }

  const params = new URLSearchParams({
    path: show.posterPath,
    w: "400",
    h: "600",
  });
  return `/api/plex/image?${params.toString()}`;
}

async function loadPlexShows() {
  if (plexShowsLoadPromise) return plexShowsLoadPromise;

  plexShowsError = null;

  const request = (async () => {
    try {
      const response = await fetch("/api/plex/shows");
      if (!response.ok) throw new Error("Live Plex shows are unavailable");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid Plex shows response");
      plexShows = data.map(normalizePlexShow).filter(Boolean);
    } catch {
      try {
        const response = await fetch("/plex-preview.json", { cache: "no-store" });
        if (!response.ok) throw new Error("TV preview is unavailable");
        const data = await response.json();
        if (!Array.isArray(data?.tv)) throw new Error("TV preview is invalid");
        plexShows = data.tv.map(normalizePlexShow).filter(Boolean);
      } catch {
        plexShows = null;
        plexShowsError = "The shows library could not be loaded. Please try again shortly.";
      }
    }

    renderAllPlexShowsPanels();
    return plexShows;
  })();

  plexShowsLoadPromise = request;
  renderAllPlexShowsPanels();
  try {
    return await request;
  } finally {
    if (plexShowsLoadPromise === request) plexShowsLoadPromise = null;
  }
}

function formatPlexDuration(minutes) {
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes <= 0) return null;
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const remainder = total % 60;
  if (!hours) return `${remainder}m`;
  return `${hours}h${remainder ? ` ${remainder}m` : ""}`;
}

function openPlexMediaPreview(item, mediaType = "show") {
  document.querySelector("[data-plex-media-preview]")?.remove();

  const dialog = createPlexElement("dialog", {
    className: "plex-media-preview",
    attributes: {
      "data-plex-media-preview": "true",
      "aria-labelledby": "plex-media-preview-title",
    },
  });
  const close = createPlexElement("button", {
    className: "plex-media-preview__close",
    text: "×",
    attributes: { type: "button", "aria-label": "Close details" },
  });
  close.addEventListener("click", () => dialog.close());

  const layout = createPlexElement("div", { className: "plex-media-preview__layout" });
  const poster = createPlexElement("div", { className: "plex-media-preview__poster" });
  const posterUrl = plexShowPosterUrl(item);
  if (posterUrl) {
    poster.append(
      createPlexElement("img", {
        attributes: {
          src: posterUrl,
          alt: `${item.title} poster`,
          width: "440",
          height: "660",
        },
      }),
    );
  } else {
    poster.append(createPlexElement("span", { text: "Poster unavailable" }));
  }

  const content = createPlexElement("div", { className: "plex-media-preview__content" });
  const title = createPlexElement("h3", {
    text: item.title,
    attributes: { id: "plex-media-preview-title" },
  });
  const meta = createPlexElement("div", { className: "plex-media-preview__meta" });
  const metaParts = [item.year];
  if (mediaType === "show" && item.seasons != null) {
    const seasons = Math.max(0, Math.trunc(item.seasons));
    metaParts.push(`${seasons} ${seasons === 1 ? "season" : "seasons"}`);
  }
  if (mediaType === "movie") metaParts.push(formatPlexDuration(item.durationMinutes));
  metaParts.push(item.contentRating);
  const metaText = metaParts.filter(Boolean).join(" • ");
  if (metaText) meta.append(createPlexElement("span", { text: metaText }));
  if (item.rating != null) {
    meta.append(
      createPlexElement("span", {
        className: "plex-media-preview__rating",
        text: `★ ${item.rating.toFixed(1)}`,
      }),
    );
  }
  content.append(title, meta);

  if (item.studio) {
    const studio = createPlexElement("p", { className: "plex-media-preview__studio" });
    studio.append(
      createPlexElement("strong", { text: "Studio: " }),
      document.createTextNode(item.studio),
    );
    content.append(studio);
  }

  if (item.genres.length) {
    const genres = createPlexElement("div", { className: "plex-media-preview__genres" });
    item.genres.slice(0, 8).forEach((genre) =>
      genres.append(createPlexElement("span", { text: genre })),
    );
    content.append(genres);
  }
  if (item.summary) {
    content.append(
      createPlexElement("p", { className: "plex-media-preview__summary", text: item.summary }),
    );
  }

  layout.append(poster, content);
  dialog.append(close, layout);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

window.addEventListener("plexpoint:open-media-preview", (event) => {
  const item = normalizePlexShow(event.detail?.item);
  if (!item) return;
  openPlexMediaPreview(item, event.detail?.mediaType === "show" ? "show" : "movie");
});

function createPlexShowCard(show, index, mediaType = "show", testIdPrefix = "collection-show") {
  const card = createPlexElement("article", {
    className:
      "border bg-card text-card-foreground shadow-sm movie-library-card group cursor-pointer rounded-xl p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:rounded-2xl sm:p-2",
    attributes: {
      "data-testid": `${testIdPrefix}-${show.id}`,
      role: "button",
      tabindex: "0",
      "aria-label": `View details for ${show.title}`,
    },
  });
  card.title = show.title;
  card.addEventListener("click", () => openPlexMediaPreview(show, mediaType));
  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openPlexMediaPreview(show, mediaType);
  });

  const poster = createPlexElement("div", {
    className: "movie-library-poster relative aspect-[2/3] overflow-hidden rounded-lg sm:rounded-xl",
  });
  const posterUrl = plexShowPosterUrl(show);
  if (posterUrl) {
    const image = createPlexElement("img", {
      className: "h-full w-full rounded-lg object-cover sm:rounded-xl",
      attributes: {
        src: posterUrl,
        alt: `${show.title} poster`,
        loading: index < 12 ? "eager" : "lazy",
        decoding: "async",
        width: "200",
        height: "300",
      },
    });
    poster.append(image);
  } else {
    poster.append(
      createPlexElement("div", {
        className: "flex h-full items-center justify-center bg-muted px-3 text-center text-xs text-muted-foreground",
        text: "Poster unavailable",
      }),
    );
  }

  if (show.rating != null) {
    const badge = createPlexElement("div", {
      className:
        "glass absolute left-1.5 top-1.5 z-10 flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-[10px] sm:left-2 sm:top-2 sm:px-2 sm:py-1 sm:text-[11px]",
    });
    badge.append(
      createPlexElement("span", { className: "text-yellow-400", text: "★" }),
      createPlexElement("span", {
        className: "font-semibold",
        text: show.rating.toFixed(1),
      }),
    );
    poster.append(badge);
  }

  const body = createPlexElement("div", {
    className: "p-6 movie-library-card__body px-1 pb-1 pt-2 sm:pt-3",
  });
  const details = [];
  if (show.year != null) details.push(String(Math.trunc(show.year)));
  if (mediaType === "show" && show.seasons != null) {
    const seasons = Math.max(0, Math.trunc(show.seasons));
    details.push(`${seasons} ${seasons === 1 ? "season" : "seasons"}`);
  }
  if (mediaType === "movie") {
    const duration = formatPlexDuration(show.durationMinutes);
    if (duration) details.push(duration);
  }
  if (show.genres[0]) details.push(show.genres[0]);

  body.append(
    createPlexElement("h6", {
      className: "truncate text-[11px] font-semibold text-white sm:text-xs",
      text: show.title,
    }),
    createPlexElement("p", {
      className: "truncate text-[10px] text-muted-foreground sm:text-[11px]",
      text: details.join(" • ") || (mediaType === "movie" ? "Movie" : "TV show"),
    }),
  );
  card.append(poster, body);
  return card;
}

function stylePlexSelectOptions(select) {
  if (!select) return;
  select.style.colorScheme = "dark";
  for (const option of select.options) {
    option.style.backgroundColor = option.selected ? "#ff7b00" : "#171c26";
    option.style.color = option.selected ? "#ffffff" : "#f8fafc";
  }
}

function updatePlexShowsGenreOptions(panel) {
  const select = panel.querySelector("[data-plex-shows-genre]");
  if (!select || !plexShows) return;

  const genres = [...new Set(plexShows.flatMap((show) => show.genres))].sort((a, b) =>
    a.localeCompare(b),
  );
  const currentOptions = [...select.options].slice(1).map((option) => option.value);
  if (currentOptions.join("\n") === genres.join("\n")) {
    stylePlexSelectOptions(select);
    return;
  }

  select.replaceChildren(createPlexElement("option", { text: "All genres", attributes: { value: "all" } }));
  for (const genre of genres) {
    select.append(createPlexElement("option", { text: genre, attributes: { value: genre } }));
  }
  select.value = genres.includes(plexShowsFilters.genre) ? plexShowsFilters.genre : "all";
  stylePlexSelectOptions(select);
}

function renderPlexShowsPanel(panel) {
  const grid = panel.querySelector("[data-plex-shows-grid]");
  const status = panel.querySelector("[data-plex-shows-status]");
  if (!grid || !status) return;

  if (plexShowsLoadPromise && plexShows == null) {
    status.hidden = false;
    status.textContent = "Loading the PlexPoint shows library…";
    grid.hidden = true;
    return;
  }

  if (plexShowsError) {
    status.hidden = false;
    status.textContent = plexShowsError;
    grid.hidden = true;
    return;
  }

  if (!plexShows) {
    status.hidden = false;
    status.textContent = "Open the Shows tab to load the TV library.";
    grid.hidden = true;
    return;
  }

  updatePlexShowsGenreOptions(panel);
  const query = plexShowsFilters.query.trim().toLowerCase();
  let filtered = plexShows.filter((show) => {
    const matchesGenre =
      plexShowsFilters.genre === "all" || show.genres.includes(plexShowsFilters.genre);
    const matchesQuery =
      !query ||
      show.title.toLowerCase().includes(query) ||
      String(show.year ?? "").includes(query) ||
      show.genres.some((genre) => genre.toLowerCase().includes(query));
    return matchesGenre && matchesQuery;
  });

  if (plexShowsFilters.sort === "rating-desc") {
    filtered = [...filtered].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
  } else if (plexShowsFilters.sort === "year-desc") {
    filtered = [...filtered].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  } else if (plexShowsFilters.sort === "title-asc") {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  }

  grid.replaceChildren();
  if (filtered.length === 0) {
    status.hidden = false;
    status.textContent = "No shows match those filters.";
    grid.hidden = true;
    return;
  }

  const fragment = document.createDocumentFragment();
  filtered.forEach((show, index) => fragment.append(createPlexShowCard(show, index)));
  grid.append(fragment);
  grid.hidden = false;
  status.hidden = true;
}

function renderAllPlexShowsPanels() {
  document.querySelectorAll("[data-plex-shows-panel]").forEach(renderPlexShowsPanel);
}

function createPlexShowsPanel() {
  const panel = createPlexElement("div", {
    className: "movie-library-panel rounded-2xl p-3 sm:rounded-[1.75rem] sm:p-5",
    attributes: { "data-plex-shows-panel": "true" },
  });

  const searchRow = createPlexElement("div", { className: "flex" });
  const search = createPlexElement("input", {
    className:
      "flex w-full flex-1 border px-4 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 h-10 rounded-xl border-white/10 bg-white/[0.035] text-sm text-foreground placeholder:text-slate-500 focus-visible:ring-primary/40 sm:h-12 sm:text-base",
    attributes: {
      type: "search",
      placeholder: "Search shows (title, year, genre)…",
      "aria-label": "Search shows",
      "data-plex-shows-search": "true",
    },
  });
  search.value = plexShowsFilters.query;
  search.addEventListener("input", () => {
    plexShowsFilters.query = search.value;
    renderPlexShowsPanel(panel);
  });
  searchRow.append(search);

  const filterRow = createPlexElement("div", {
    className: "mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-row sm:gap-3",
    attributes: { "data-plex-library-filter-row": "true" },
  });
  const selectClass =
    "h-10 w-full rounded-xl border border-white/10 bg-white/[0.035] px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 sm:h-12 sm:w-72 sm:text-base";
  const genre = createPlexElement("select", {
    className: selectClass,
    attributes: { "aria-label": "Filter shows by genre", "data-plex-shows-genre": "true" },
  });
  genre.append(createPlexElement("option", { text: "All genres", attributes: { value: "all" } }));
  genre.value = plexShowsFilters.genre;
  stylePlexSelectOptions(genre);
  genre.addEventListener("change", () => {
    plexShowsFilters.genre = genre.value;
    stylePlexSelectOptions(genre);
    renderPlexShowsPanel(panel);
  });

  const sort = createPlexElement("select", {
    className: selectClass,
    attributes: { "aria-label": "Sort shows", "data-plex-shows-sort": "true" },
  });
  for (const [value, text] of [
    ["library", "Library order"],
    ["rating-desc", "Rating: high to low"],
    ["year-desc", "Newest first"],
    ["title-asc", "Title: A to Z"],
  ]) {
    sort.append(createPlexElement("option", { text, attributes: { value } }));
  }
  sort.value = plexShowsFilters.sort;
  stylePlexSelectOptions(sort);
  sort.addEventListener("change", () => {
    plexShowsFilters.sort = sort.value;
    stylePlexSelectOptions(sort);
    renderPlexShowsPanel(panel);
  });
  filterRow.append(genre, sort);

  const status = createPlexElement("div", {
    className:
      "mt-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-10 text-center text-sm text-muted-foreground sm:mt-6",
    text: "Open the Shows tab to load the TV library.",
    attributes: { "data-plex-shows-status": "true", "aria-live": "polite" },
  });
  const grid = createPlexElement("div", {
    className:
      "movie-library-grid grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 sm:gap-4 sm:pt-6 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8",
    attributes: { "data-plex-shows-grid": "true" },
  });
  grid.hidden = true;

  panel.append(searchRow, filterRow, status, grid);
  return panel;
}

function updatePlexAnimeGenreOptions(panel, library) {
  const select = panel.querySelector("[data-plex-anime-genre]");
  if (!select || !library.items) return;
  const genres = [...new Set(library.items.flatMap((item) => item.genres))].sort((a, b) =>
    a.localeCompare(b),
  );
  const currentOptions = [...select.options].slice(1).map((option) => option.value);
  if (currentOptions.join("\n") !== genres.join("\n")) {
    select.replaceChildren(
      createPlexElement("option", { text: "All genres", attributes: { value: "all" } }),
    );
    genres.forEach((genre) =>
      select.append(createPlexElement("option", { text: genre, attributes: { value: genre } })),
    );
  }
  select.value = genres.includes(library.filters.genre) ? library.filters.genre : "all";
  stylePlexSelectOptions(select);
}

function renderPlexAnimePanel(panel, libraryKey) {
  const library = plexAnimeLibraries[libraryKey];
  const grid = panel.querySelector("[data-plex-anime-grid]");
  const status = panel.querySelector("[data-plex-anime-status]");
  if (!library || !grid || !status) return;

  if (library.loadPromise && library.items == null) {
    status.hidden = false;
    status.textContent = `Loading the PlexPoint ${library.label.toLowerCase()} library…`;
    grid.hidden = true;
    return;
  }
  if (library.error) {
    status.hidden = false;
    status.textContent = library.error;
    grid.hidden = true;
    return;
  }
  if (!library.items) {
    status.hidden = false;
    status.textContent = `Open ${library.label} to load the library.`;
    grid.hidden = true;
    return;
  }

  updatePlexAnimeGenreOptions(panel, library);
  const query = library.filters.query.trim().toLowerCase();
  let filtered = library.items.filter((item) => {
    const matchesGenre =
      library.filters.genre === "all" || item.genres.includes(library.filters.genre);
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      String(item.year ?? "").includes(query) ||
      item.genres.some((genre) => genre.toLowerCase().includes(query));
    return matchesGenre && matchesQuery;
  });
  if (library.filters.sort === "rating-desc") {
    filtered = [...filtered].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
  } else if (library.filters.sort === "year-desc") {
    filtered = [...filtered].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  } else if (library.filters.sort === "title-asc") {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  }

  grid.replaceChildren();
  if (!filtered.length) {
    status.hidden = false;
    status.textContent = `No ${library.label.toLowerCase()} match those filters.`;
    grid.hidden = true;
    return;
  }
  const fragment = document.createDocumentFragment();
  filtered.forEach((item, index) =>
    fragment.append(
      createPlexShowCard(
        item,
        index,
        library.mediaType,
        libraryKey === "anime-movies" ? "collection-anime-movie" : "collection-anime-show",
      ),
    ),
  );
  grid.append(fragment);
  grid.hidden = false;
  status.hidden = true;
}

function renderAllPlexAnimePanels(libraryKey) {
  document
    .querySelectorAll(`[data-plex-anime-panel="${libraryKey}"]`)
    .forEach((panel) => renderPlexAnimePanel(panel, libraryKey));
}

async function loadPlexAnimeLibrary(libraryKey) {
  const library = plexAnimeLibraries[libraryKey];
  if (!library || library.loadPromise) return library?.loadPromise;
  library.error = null;

  const request = (async () => {
    try {
      const response = await fetch(library.endpoint);
      if (!response.ok) throw new Error("Live anime library unavailable");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid anime library response");
      library.items = data.map(normalizePlexShow).filter(Boolean);
    } catch {
      try {
        const response = await fetch("/plex-preview.json");
        if (!response.ok) throw new Error("Preview unavailable");
        const data = await response.json();
        const fallback =
          library.mediaType === "movie"
            ? (Array.isArray(data.movies) ? data.movies : []).filter((item) =>
                Array.isArray(item.genres)
                  ? item.genres.some((genre) => /anime|animation/i.test(String(genre)))
                  : false,
              )
            : Array.isArray(data.tv)
              ? data.tv
              : [];
        library.items = fallback.map(normalizePlexShow).filter(Boolean);
        if (!library.items.length) throw new Error("No preview items");
      } catch {
        library.items = null;
        library.error = `The ${library.label.toLowerCase()} library could not be loaded. Please try again shortly.`;
      }
    }
    renderAllPlexAnimePanels(libraryKey);
    return library.items;
  })();

  library.loadPromise = request;
  renderAllPlexAnimePanels(libraryKey);
  try {
    return await request;
  } finally {
    if (library.loadPromise === request) library.loadPromise = null;
  }
}

function createPlexAnimePanel(libraryKey) {
  const library = plexAnimeLibraries[libraryKey];
  const panel = createPlexElement("div", {
    className: "movie-library-panel rounded-2xl p-3 sm:rounded-[1.75rem] sm:p-5",
    attributes: { "data-plex-anime-panel": libraryKey },
  });
  const searchRow = createPlexElement("div", { className: "flex" });
  const search = createPlexElement("input", {
    className:
      "flex w-full flex-1 border px-4 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 h-10 rounded-xl border-white/10 bg-white/[0.035] text-sm text-foreground placeholder:text-slate-500 focus-visible:ring-primary/40 sm:h-12 sm:text-base",
    attributes: {
      type: "search",
      placeholder: `Search ${library.label.toLowerCase()} (title, year, genre)…`,
      "aria-label": `Search ${library.label}`,
      "data-plex-anime-search": libraryKey,
    },
  });
  search.value = library.filters.query;
  search.addEventListener("input", () => {
    library.filters.query = search.value;
    renderPlexAnimePanel(panel, libraryKey);
  });
  searchRow.append(search);

  const filterRow = createPlexElement("div", {
    className: "mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-row sm:gap-3",
    attributes: { "data-plex-library-filter-row": "true" },
  });
  const selectClass =
    "h-10 w-full rounded-xl border border-white/10 bg-white/[0.035] px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 sm:h-12 sm:w-72 sm:text-base";
  const genre = createPlexElement("select", {
    className: selectClass,
    attributes: { "aria-label": `Filter ${library.label} by genre`, "data-plex-anime-genre": libraryKey },
  });
  genre.append(createPlexElement("option", { text: "All genres", attributes: { value: "all" } }));
  genre.addEventListener("change", () => {
    library.filters.genre = genre.value;
    stylePlexSelectOptions(genre);
    renderPlexAnimePanel(panel, libraryKey);
  });
  const sort = createPlexElement("select", {
    className: selectClass,
    attributes: { "aria-label": `Sort ${library.label}`, "data-plex-anime-sort": libraryKey },
  });
  for (const [value, text] of [
    ["library", "Library order"],
    ["rating-desc", "Rating: high to low"],
    ["year-desc", "Newest first"],
    ["title-asc", "Title: A to Z"],
  ]) {
    sort.append(createPlexElement("option", { text, attributes: { value } }));
  }
  sort.addEventListener("change", () => {
    library.filters.sort = sort.value;
    stylePlexSelectOptions(sort);
    renderPlexAnimePanel(panel, libraryKey);
  });
  stylePlexSelectOptions(genre);
  stylePlexSelectOptions(sort);
  filterRow.append(genre, sort);

  const status = createPlexElement("div", {
    className:
      "mt-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-10 text-center text-sm text-muted-foreground sm:mt-6",
    text: `Open ${library.label} to load the library.`,
    attributes: { "data-plex-anime-status": libraryKey, "aria-live": "polite" },
  });
  const grid = createPlexElement("div", {
    className:
      "movie-library-grid grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 sm:gap-4 sm:pt-6 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8",
    attributes: { "data-plex-anime-grid": libraryKey },
  });
  grid.hidden = true;
  panel.append(searchRow, filterRow, status, grid);
  return panel;
}

function createPlexLibrarySwitcher() {
  const switcher = createPlexElement("div", {
    className: "plex-library-switcher h-10 w-full text-sm sm:h-12 sm:w-72 sm:text-base",
    attributes: {
      "data-plex-library-switcher": "true",
    },
  });
  const trigger = createPlexElement("button", {
    className: "plex-library-switcher__trigger",
    attributes: {
      type: "button",
      "aria-label": "Choose Plex library",
      "aria-haspopup": "listbox",
      "aria-expanded": "false",
      "data-plex-library-trigger": "true",
    },
  });
  const label = createPlexElement("span", { attributes: { "data-plex-library-label": "true" } });
  trigger.append(label);

  const menu = createPlexElement("div", {
    className: "plex-library-switcher__menu",
    attributes: { role: "listbox", "aria-label": "Plex library", hidden: "hidden" },
  });
  for (const choice of plexLibraryChoices) {
    const option = createPlexElement("button", {
      className: "plex-library-switcher__option",
      text: choice.label,
      attributes: {
        type: "button",
        role: "option",
        "data-plex-library-option": choice.value,
      },
    });
    option.addEventListener("click", () => {
      closePlexLibrarySwitcher(switcher);
      setPlexLibraryTab(choice.value);
    });
    menu.append(option);
  }

  trigger.addEventListener("click", () => {
    const willOpen = menu.hidden;
    document.querySelectorAll("[data-plex-library-switcher]").forEach(closePlexLibrarySwitcher);
    menu.hidden = !willOpen;
    trigger.setAttribute("aria-expanded", String(willOpen));
    switcher.classList.toggle("is-open", willOpen);
  });
  switcher.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closePlexLibrarySwitcher(switcher);
    trigger.focus();
  });
  document.addEventListener("click", (event) => {
    if (!switcher.contains(event.target)) closePlexLibrarySwitcher(switcher);
  });

  switcher.append(trigger, menu);
  updatePlexLibrarySwitcher(switcher);
  return switcher;
}

function closePlexLibrarySwitcher(switcher) {
  const menu = switcher?.querySelector(".plex-library-switcher__menu");
  const trigger = switcher?.querySelector("[data-plex-library-trigger]");
  if (menu) menu.hidden = true;
  if (trigger) trigger.setAttribute("aria-expanded", "false");
  switcher?.classList.remove("is-open");
}

function updatePlexLibrarySwitcher(switcher) {
  const activeChoice =
    plexLibraryChoices.find((choice) => choice.value === activePlexLibraryTab) || plexLibraryChoices[0];
  const label = switcher?.querySelector("[data-plex-library-label]");
  if (label && label.textContent !== activeChoice.label) label.textContent = activeChoice.label;
  switcher?.querySelectorAll("[data-plex-library-option]").forEach((option) => {
    const selected = option.dataset.plexLibraryOption === activeChoice.value;
    option.classList.toggle("is-selected", selected);
    option.setAttribute("aria-selected", String(selected));
  });
}

function setPlexLibraryTab(tab) {
  const validTabs = new Set(["movies", "shows", "anime-movies", "anime-shows"]);
  activePlexLibraryTab = validTabs.has(tab) ? tab : "movies";
  const section = document.querySelector('[data-testid="plex-collection-section"]');
  const moviePanel = section?.querySelector(
    ".movie-library-panel:not([data-plex-shows-panel]):not([data-plex-anime-panel])",
  );
  const showsPanel = section?.querySelector("[data-plex-shows-panel]");
  if (moviePanel) moviePanel.style.display = activePlexLibraryTab === "movies" ? "" : "none";
  if (showsPanel) showsPanel.style.display = activePlexLibraryTab === "shows" ? "" : "none";
  for (const [libraryKey] of Object.entries(plexAnimeLibraries)) {
    const panel = section?.querySelector(`[data-plex-anime-panel="${libraryKey}"]`);
    if (panel) panel.style.display = activePlexLibraryTab === libraryKey ? "" : "none";
  }

  const pickerTrigger = section?.querySelector('[data-testid="open-movie-quiz"]');
  if (pickerTrigger) {
    const showPicker = activePlexLibraryTab === "movies";
    pickerTrigger.hidden = !showPicker;
    pickerTrigger.setAttribute("aria-hidden", String(!showPicker));
  }

  section?.querySelectorAll("[data-plex-library-switcher]").forEach(updatePlexLibrarySwitcher);

  if (activePlexLibraryTab === "shows" && plexShows == null) void loadPlexShows();
  if (plexAnimeLibraries[activePlexLibraryTab]?.items == null) {
    void loadPlexAnimeLibrary(activePlexLibraryTab);
  }
}

function ensurePlexShowsSection() {
  const section = document.querySelector('[data-testid="plex-collection-section"]');
  const container = section?.querySelector(".container");
  const moviePanel = container?.querySelector(
    ".movie-library-panel:not([data-plex-shows-panel]):not([data-plex-anime-panel])",
  );
  if (!section || !container || !moviePanel) return;

  const description = [...section.querySelectorAll("p")].find((element) =>
    element.textContent?.startsWith("See live PlexPoint movie and show counts"),
  );
  const libraryDescription =
    "See live PlexPoint movie and show counts, browse each library separately, filter by genre, search by title or year, and explore every poster.";
  if (description && description.textContent !== libraryDescription) {
    description.textContent = libraryDescription;
  }

  moviePanel.id = "plex-movies-panel";
  const movieFilterRow = moviePanel.querySelector('[data-testid="movie-filter-genre"]')?.parentElement;
  if (movieFilterRow && !movieFilterRow.querySelector("[data-plex-library-switcher]")) {
    movieFilterRow.dataset.plexLibraryFilterRow = "true";
    movieFilterRow.append(createPlexLibrarySwitcher());
  }

  let showsPanel = container.querySelector("[data-plex-shows-panel]");
  const showsPanelWasCreated = !showsPanel;
  if (!showsPanel) {
    showsPanel = createPlexShowsPanel();
    showsPanel.id = "plex-shows-panel";
    moviePanel.insertAdjacentElement("afterend", showsPanel);
  }
  const showsFilterRow = showsPanel.querySelector("[data-plex-library-filter-row]");
  if (showsFilterRow && !showsFilterRow.querySelector("[data-plex-library-switcher]")) {
    showsFilterRow.append(createPlexLibrarySwitcher());
  }

  let previousPanel = showsPanel;
  for (const [libraryKey] of Object.entries(plexAnimeLibraries)) {
    let animePanel = container.querySelector(`[data-plex-anime-panel="${libraryKey}"]`);
    if (!animePanel) {
      animePanel = createPlexAnimePanel(libraryKey);
      animePanel.id = `plex-${libraryKey}-panel`;
      previousPanel.insertAdjacentElement("afterend", animePanel);
    }
    const animeFilterRow = animePanel.querySelector("[data-plex-library-filter-row]");
    if (animeFilterRow && !animeFilterRow.querySelector("[data-plex-library-switcher]")) {
      animeFilterRow.append(createPlexLibrarySwitcher());
    }
    previousPanel = animePanel;
  }

  setPlexLibraryTab(activePlexLibraryTab);
  if (showsPanelWasCreated) renderPlexShowsPanel(showsPanel);
}

function addAnimeAccessNotice() {
  const membership = document.getElementById("membership");
  if (!membership) return;

  const heading = [...membership.querySelectorAll("h1, h2, h3")].find((element) =>
    /membership|subscription|choose/i.test(element.textContent || ""),
  );
  membership.querySelector("[data-anime-access-notice]")?.remove();

  const description = [...membership.querySelectorAll("p")].find((element) =>
    /choose (access|the plan)|request movies/i.test(element.textContent || ""),
  );
  if (heading && description && !description.dataset.animeAccessIncluded) {
    description.dataset.animeAccessIncluded = "true";
    description.append(" Anime library access is available with Ruby and Platinum tiers only.");
  }

  for (const tierName of ["ruby-tier", "platinum-tier"]) {
    const tier = membership.querySelector(`[data-testid="membership-tier-${tierName}"]`);
    const featureList = tier?.querySelector("ul");
    if (!featureList || featureList.querySelector("[data-anime-tier-feature]")) continue;

    const feature = featureList.firstElementChild?.cloneNode(true);
    const label = feature?.lastElementChild;
    if (!feature || !label) continue;

    feature.dataset.animeTierFeature = "true";
    feature.className = feature.className.replace(/hidden\s+sm:flex/g, "flex");
    label.textContent = "Anime library access";
    featureList.append(feature);
  }
}

function addRevolutPaymentOption() {
  for (const dialog of document.querySelectorAll('[role="dialog"]')) {
    const stripeLink = [...dialog.querySelectorAll("a")].find((link) =>
      /buy\.stripe\.com/.test(link.href),
    );
    if (!stripeLink && !dialog.hasAttribute("data-plexpoint-updated-membership")) continue;

    const stripeLabel = [...dialog.querySelectorAll("p")].find(
      (element) => element.textContent === "Stripe checkout",
    );
    if (stripeLabel) {
      const summaryGrid = stripeLabel.parentElement?.parentElement;
      if (stripeLabel.parentElement) stripeLabel.parentElement.style.display = "none";
      summaryGrid?.classList.remove("grid-cols-2");
      summaryGrid?.classList.add("grid-cols-1");
    }

    const stripePanel = stripeLink?.closest("div.rounded-2xl");

    if (dialog.querySelector("[data-revolut-payment]")) {
      if (stripePanel) stripePanel.style.display = "none";
      continue;
    }

    const panel = document.createElement("div");
    panel.dataset.revolutPayment = "true";
    panel.className = "rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4";

    const link = document.createElement("a");
    link.href = REVOLUT_PAYMENT_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Pay with Revolut");
    link.style.cssText = "display:flex;min-height:44px;width:100%;align-items:center;justify-content:center;gap:10px;border:1px solid rgba(255,255,255,.25);border-radius:12px;background:#050505;color:#fff;font-size:15px;font-weight:700;letter-spacing:-.01em;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:transform .2s ease,background .2s ease";
    link.innerHTML = '<span aria-hidden="true" style="display:grid;height:24px;width:24px;place-items:center;border-radius:7px;background:#fff;color:#050505;font-size:17px;font-weight:900;font-style:italic">R</span><span>Pay with <span style="font-weight:850">Revolut</span></span>';
    link.addEventListener("mouseenter", () => { link.style.background = "#171717"; });
    link.addEventListener("mouseleave", () => { link.style.background = "#050505"; });

    const note = document.createElement("p");
    note.className = "mt-2 text-[11px] leading-5 text-muted-foreground sm:mt-3 sm:text-xs";
    note.textContent = "Put the plan name in the payment note and send the correct amount shown above for the plan you want. Then send a WhatsApp message so access can be confirmed.";

    panel.append(link, note);
    if (stripePanel) stripePanel.insertAdjacentElement("beforebegin", panel);
    else if (stripeLabel?.parentElement?.parentElement) {
      stripeLabel.parentElement.parentElement.insertAdjacentElement("afterend", panel);
    }
    if (stripePanel) stripePanel.style.display = "none";
  }
}

function updatePaymentCopy() {
  for (const element of document.querySelectorAll("p, li")) {
    if (element.children.length) continue;
    if (
      element.textContent === "Subscriptions can be paid monthly by bank transfer or Stripe checkout" ||
      element.textContent === "Subscriptions can be paid monthly by bank transfer, Revolut, or Stripe checkout"
    ) {
      element.textContent = "Subscriptions can be paid monthly by bank transfer or Revolut";
    }
    if (element.textContent === "Subscriptions are billed monthly via bank transfer.") {
      element.textContent = "Subscriptions are billed monthly via bank transfer or Revolut.";
    }
    if (element.textContent?.startsWith("Stripe checkout prices may be higher")) element.style.display = "none";
    if (element.textContent?.startsWith("Stripe checkout may also be offered")) element.style.display = "none";
  }
}

function updateBankDetails() {
  for (const dialog of document.querySelectorAll('[role="dialog"]')) {
    for (const paragraph of dialog.querySelectorAll("p")) {
      if (paragraph.textContent === "58925008") paragraph.textContent = BANK_ACCOUNT_NUMBER;
      if (paragraph.textContent === "09-01-28") paragraph.textContent = BANK_SORT_CODE;
    }
  }
}

document.addEventListener(
  "click",
  (event) => {
    const button = event.target.closest?.("button[aria-label]");
    if (!button) return;

    const label = button.getAttribute("aria-label");
    const replacement =
      label === "Copy account" ? BANK_ACCOUNT_NUMBER :
      label === "Copy sortCode" ? BANK_SORT_CODE :
      null;
    if (!replacement) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    navigator.clipboard.writeText(replacement);
  },
  true,
);

function applyEnhancements() {
  updateNavigationBrand();
  ensurePlexShowsSection();
  addAnimeAccessNotice();
  addRevolutPaymentOption();
  updatePaymentCopy();
  updateBankDetails();
  updateHomepageLibraryCounts();
  updateHomepagePlexStatus();
}

new MutationObserver(applyEnhancements).observe(document.body, {
  childList: true,
  subtree: true,
});

applyEnhancements();
loadHomepageLibraryCounts();
refreshHomepagePlexStatus();
window.setInterval(refreshHomepagePlexStatus, PLEX_STATUS_REFRESH_MS);
