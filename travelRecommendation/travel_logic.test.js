const test = require("node:test");
const assert = require("node:assert/strict");
const { collectPlaces, categoryForKeyword } = require("./travel_logic");

test("collectPlaces tags each group and categoryForKeyword maps singular and plural keywords", () => {
  const places = collectPlaces({
    name: "Europe",
    countries: [{ name: "France" }],
    cities: [{ name: "Paris" }],
    temples: [{ name: "Pantheon" }],
    beaches: [{ name: "Bondi" }],
  });

  assert.deepEqual(
    places.map((place) => ({
      name: place.name,
      kind: place.kind,
      region: place.region,
    })),
    [
      { name: "France", kind: "country", region: "Europe" },
      { name: "Paris", kind: "city", region: "Europe" },
      { name: "Pantheon", kind: "temple", region: "Europe" },
      { name: "Bondi", kind: "beach", region: "Europe" },
    ],
  );

  assert.deepEqual(collectPlaces({}), []);

  assert.equal(categoryForKeyword("Beaches"), "beach");
  assert.equal(categoryForKeyword("temple"), "temple");
  assert.equal(categoryForKeyword("countries"), "country");
  assert.equal(categoryForKeyword("city"), "city");
  assert.equal(categoryForKeyword("paris"), undefined);
});
