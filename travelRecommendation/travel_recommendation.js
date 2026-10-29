const PLACEHOLDER_IMAGE = "./placeholder.svg";

let searchRequestId = 0;

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const isUsableImage = (url) =>
  typeof url === "string" && url.trim() !== "" && !url.includes("example.com");

const keywordVariations = {
  beach: ["beach", "beaches"],
  temple: ["temple", "temples"],
  country: ["country", "countries"],
  city: ["city", "cities"],
};

const collectPlaces = (data) => {
  const region = data.name || "";
  const withKind = (items, kind) =>
    (items || []).map((place) => ({
      ...place,
      kind,
      region,
    }));

  return [
    ...withKind(data.countries, "country"),
    ...withKind(data.cities, "city"),
    ...withKind(data.temples, "temple"),
    ...withKind(data.beaches, "beach"),
  ];
};

const categoryForKeyword = (keyword) => {
  const normalized = keyword.toLowerCase();
  return Object.keys(keywordVariations).find((category) =>
    keywordVariations[category].includes(normalized),
  );
};

const matchesPlace = (place, keyword) => {
  const normalized = keyword.toLowerCase();
  return [place.name, place.description, place.region]
    .filter(Boolean)
    .some((value) => value.toLowerCase().includes(normalized));
};

const renderPlaces = (places) =>
  places
    .map((place) => {
      const image = isUsableImage(place.image) ? place.image : PLACEHOLDER_IMAGE;
      const alt = isUsableImage(place.image)
        ? place.name
        : `Placeholder image for ${place.name}`;

      return `
        <article>
          <img src="${escapeHtml(image)}" alt="${escapeHtml(alt)}" />
          <h2>${escapeHtml(place.name)}</h2>
          <p>${escapeHtml(place.description || "")}</p>
        </article>
      `;
    })
    .join("");

const searchRecommendations = () => {
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const results = document.getElementById("results");
  const requestId = ++searchRequestId;

  if (!keyword) {
    results.innerHTML = "<p>Enter a keyword to search for recommendations.</p>";
    return;
  }

  results.innerHTML = "<p>Searching...</p>";

  fetch("./travel_recommendation_api.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Could not load recommendations.");
      }
      return response.json();
    })
    .then((data) => {
      if (requestId !== searchRequestId) {
        return;
      }

      const places = collectPlaces(data);
      const category = categoryForKeyword(keyword);
      const matches = category
        ? places.filter((place) => place.kind === category)
        : places.filter((place) => matchesPlace(place, keyword));

      if (matches.length === 0) {
        results.innerHTML = `<p>No recommendations found for "${escapeHtml(keyword)}".</p>`;
        return;
      }

      results.innerHTML = renderPlaces(matches);
    })
    .catch(() => {
      if (requestId !== searchRequestId) {
        return;
      }
      results.innerHTML = "<p>An error occurred while fetching recommendations.</p>";
    });
};

const resetResults = () => {
  searchRequestId += 1;
  document.getElementById("searchInput").value = "";
  document.getElementById("results").innerHTML = "";
};

document.getElementById("btnSearch").addEventListener("click", searchRecommendations);
document.getElementById("btnReset").addEventListener("click", resetResults);

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("contactStatus");

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email, and message.";
      return;
    }

    status.textContent = `Thanks, ${name}. Your message has been sent.`;
    contactForm.reset();
  });
}
