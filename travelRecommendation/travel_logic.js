const travelLogic = (() => {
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

  return { collectPlaces, categoryForKeyword };
})();

if (typeof module === "object" && module.exports) {
  module.exports = travelLogic;
}
