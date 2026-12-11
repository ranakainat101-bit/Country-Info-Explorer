const DATA_SOURCES = [
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json",
  "https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,area,flags,cca3,cca2,currencies,languages,borders,timezones,maps"
];

const FALLBACK_COUNTRIES = [
  {
    name: { common: "Pakistan", official: "Islamic Republic of Pakistan" },
    cca2: "PK",
    cca3: "PAK",
    capital: ["Islamabad"],
    region: "Asia",
    subregion: "Southern Asia",
    population: 241499431,
    area: 881912,
    flags: { png: "https://flagcdn.com/w320/pk.png" },
    currencies: { PKR: { name: "Pakistani rupee", symbol: "₨" } },
    languages: { ur: "Urdu", en: "English" },
    borders: ["AFG", "CHN", "IND", "IRN"],
    timezones: ["UTC+05:00"],
    maps: { googleMaps: "https://goo.gl/maps/9M4Q5" }
  },
  {
    name: { common: "India", official: "Republic of India" },
    cca2: "IN",
    cca3: "IND",
    capital: ["New Delhi"],
    region: "Asia",
    subregion: "Southern Asia",
    population: 1428627663,
    area: 3287590,
    flags: { png: "https://flagcdn.com/w320/in.png" },
    currencies: { INR: { name: "Indian rupee", symbol: "₹" } },
    languages: { hi: "Hindi", en: "English" },
    borders: ["BGD", "BTN", "CHN", "MMR", "NPL", "PAK"],
    timezones: ["UTC+05:30"],
    maps: { googleMaps: "https://goo.gl/maps/WSk3f" }
  },
  {
    name: { common: "China", official: "People's Republic of China" },
    cca2: "CN",
    cca3: "CHN",
    capital: ["Beijing"],
    region: "Asia",
    subregion: "Eastern Asia",
    population: 1425671352,
    area: 9706961,
    flags: { png: "https://flagcdn.com/w320/cn.png" },
    currencies: { CNY: { name: "Chinese yuan", symbol: "¥" } },
    languages: { zh: "Chinese" },
    borders: ["AFG", "BTN", "IND", "KAZ", "KGZ", "LAO", "MNG", "MMR", "NPL", "PRK", "PAK", "RUS", "TJK", "VNM"],
    timezones: ["UTC+08:00"],
    maps: { googleMaps: "https://goo.gl/maps/5Ny8k" }
  },
  {
    name: { common: "United States", official: "United States of America" },
    cca2: "US",
    cca3: "USA",
    capital: ["Washington, D.C."],
    region: "Americas",
    subregion: "North America",
    population: 339996563,
    area: 9372610,
    flags: { png: "https://flagcdn.com/w320/us.png" },
    currencies: { USD: { name: "United States dollar", symbol: "$" } },
    languages: { en: "English" },
    borders: ["CAN", "MEX"],
    timezones: ["UTC-12:00", "UTC-11:00", "UTC-10:00", "UTC-09:00", "UTC-08:00", "UTC-07:00", "UTC-06:00", "UTC-05:00", "UTC-04:00"],
    maps: { googleMaps: "https://goo.gl/maps/e8M246zY4" }
  },
  {
    name: { common: "United Kingdom", official: "United Kingdom of Great Britain and Northern Ireland" },
    cca2: "GB",
    cca3: "GBR",
    capital: ["London"],
    region: "Europe",
    subregion: "Northern Europe",
    population: 67736802,
    area: 242900,
    flags: { png: "https://flagcdn.com/w320/gb.png" },
    currencies: { GBP: { name: "British pound", symbol: "£" } },
    languages: { en: "English" },
    borders: ["IRL"],
    timezones: ["UTC-08:00", "UTC-05:00", "UTC+00:00", "UTC+01:00"],
    maps: { googleMaps: "https://goo.gl/maps/FoD9G" }
  },
  {
    name: { common: "Japan", official: "Japan" },
    cca2: "JP",
    cca3: "JPN",
    capital: ["Tokyo"],
    region: "Asia",
    subregion: "Eastern Asia",
    population: 123294513,
    area: 377930,
    flags: { png: "https://flagcdn.com/w320/jp.png" },
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    languages: { ja: "Japanese" },
    borders: [],
    timezones: ["UTC+09:00"],
    maps: { googleMaps: "https://goo.gl/maps/6K6gZ" }
  },
  {
    name: { common: "Germany", official: "Federal Republic of Germany" },
    cca2: "DE",
    cca3: "DEU",
    capital: ["Berlin"],
    region: "Europe",
    subregion: "Western Europe",
    population: 83294633,
    area: 357114,
    flags: { png: "https://flagcdn.com/w320/de.png" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    languages: { de: "German" },
    borders: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
    timezones: ["UTC+01:00"],
    maps: { googleMaps: "https://goo.gl/maps/mD9FBMq1nvXUBrkv6" }
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia" },
    cca2: "AU",
    cca3: "AUS",
    capital: ["Canberra"],
    region: "Oceania",
    subregion: "Australia and New Zealand",
    population: 26638544,
    area: 7692024,
    flags: { png: "https://flagcdn.com/w320/au.png" },
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    languages: { en: "English" },
    borders: [],
    timezones: ["UTC+05:00", "UTC+06:30", "UTC+07:00", "UTC+08:00", "UTC+09:30", "UTC+10:00", "UTC+10:30", "UTC+11:30"],
    maps: { googleMaps: "https://goo.gl/maps/DcjP8" }
  }
];

const existingGrid = document.getElementById("countryGrid");

if (!existingGrid) {
  const root = document.getElementById("app") || document.querySelector("main") || document.body;

  root.innerHTML = `
    <section class="country-app">
      <h2>Country Info Explorer</h2>
      <p class="country-subtitle">Search countries, filter by region, and open details.</p>

      <div class="country-controls">
        <input
          type="text"
          id="searchInput"
          placeholder="Search by country or capital..."
          autocomplete="off"
        />

        <select id="regionFilter">
          <option value="">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
          <option value="Antarctic">Antarctic</option>
        </select>
      </div>

      <p id="status">Loading countries...</p>
      <div id="countryGrid" class="country-grid"></div>
      <div id="countryDetail" class="country-detail" style="display:none;"></div>
    </section>
  `;
}

const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const countryGrid = document.getElementById("countryGrid");
const statusText = document.getElementById("status");

let countryDetail = document.getElementById("countryDetail");

if (!countryDetail) {
  countryDetail = document.createElement("div");
  countryDetail.id = "countryDetail";
  countryDetail.className = "country-detail";
  countryDetail.style.display = "none";
  document.body.appendChild(countryDetail);
}

let allCountries = [];

function normalizeCountry(country) {
  return {
    code: country.cca3,
    code2: country.cca2,
    name: country.name?.common || "Unknown",
    official: country.name?.official || country.name?.common || "Unknown",
    capital: country.capital && country.capital.length
      ? country.capital.join(", ")
      : "N/A",
    region: country.region || "N/A",
    subregion: country.subregion || "N/A",
    population: country.population || 0,
    area: country.area || 0,
    flag: country.flags?.png || `https://flagcdn.com/w320/${(country.cca2 || "").toLowerCase()}.png`,
    currencies: country.currencies
      ? Object.values(country.currencies)
          .map(function (currency) {
            return currency.name + (currency.symbol ? ` (${currency.symbol})` : "");
          })
          .join(", ")
      : "N/A",
    languages: country.languages
      ? Object.values(country.languages).join(", ")
      : "N/A",
    borders: country.borders || [],
    timezones: country.timezones || [],
    mapLink: country.maps?.googleMaps || ""
  };
}

async function fetchCountries() {
  statusText.textContent = "Loading countries...";

  for (const url of DATA_SOURCES) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        continue;
      }

      const data = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        continue;
      }

      allCountries = data
        .map(normalizeCountry)
        .filter(function (country) {
          return country.name !== "Unknown";
        })
        .sort(function (a, b) {
          return a.name.localeCompare(b.name);
        });

      if (allCountries.length > 0) {
        renderCountries();
        return;
      }
    } catch (error) {
      console.log("Source failed:", url);
    }
  }

  allCountries = FALLBACK_COUNTRIES
    .map(normalizeCountry)
    .sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });

  statusText.textContent = "Online data unavailable. Showing local country data.";
  renderCountries();
}

function getFilteredCountries() {
  const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const regionValue = regionFilter ? regionFilter.value : "";

  return allCountries.filter(function (country) {
    const matchesSearch =
      country.name.toLowerCase().includes(searchValue) ||
      country.capital.toLowerCase().includes(searchValue) ||
      country.region.toLowerCase().includes(searchValue);

    const matchesRegion = !regionValue || country.region === regionValue;

    return matchesSearch && matchesRegion;
  });
}

function renderCountries() {
  const filtered = getFilteredCountries();

  if (filtered.length === 0) {
    countryGrid.innerHTML = "";
    statusText.textContent = "No country found. Try another search.";
    return;
  }

  statusText.textContent = `Showing ${filtered.length} countries`;

  countryGrid.innerHTML = filtered
    .map(function (country) {
      return `
        <article class="country-card" data-code="${country.code}">
          <img src="${country.flag}" alt="Flag of ${country.name}" loading="lazy" />
          <div class="country-card-body">
            <h3>${country.name}</h3>
            <p><strong>Capital:</strong> ${country.capital}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <p><strong>Population:</strong> ${formatNumber(country.population)}</p>
            <button class="view-btn" data-code="${country.code}">View Details</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function formatNumber(number) {
  return Number(number).toLocaleString("en-US");
}

function showCountryDetail(code) {
  const country = allCountries.find(function (item) {
    return item.code === code;
  });

  if (!country) return;

  const borderNames = country.borders
    .map(function (borderCode) {
      const borderCountry = allCountries.find(function (item) {
        return item.code === borderCode;
      });
      return borderCountry ? borderCountry.name : borderCode;
    })
    .join(", ");

  countryGrid.style.display = "none";

  if (statusText) {
    statusText.style.display = "none";
  }

  countryDetail.style.display = "block";
  countryDetail.innerHTML = `
    <button id="backBtn" class="back-btn">← Back to Countries</button>

    <div class="detail-header">
      <img src="${country.flag}" alt="Flag of ${country.name}" />
      <div>
        <h2>${country.name}</h2>
        <p class="official-name">${country.official}</p>
      </div>
    </div>

    <div class="detail-grid">
      <p><strong>Capital:</strong> ${country.capital}</p>
      <p><strong>Region:</strong> ${country.region}</p>
      <p><strong>Subregion:</strong> ${country.subregion}</p>
      <p><strong>Population:</strong> ${formatNumber(country.population)}</p>
      <p><strong>Area:</strong> ${formatNumber(country.area)} km²</p>
      <p><strong>Currency:</strong> ${country.currencies}</p>
      <p><strong>Languages:</strong> ${country.languages}</p>
      <p><strong>Country Code:</strong> ${country.code}</p>
      <p><strong>Timezones:</strong> ${country.timezones.join(", ") || "N/A"}</p>
      <p><strong>Borders:</strong> ${borderNames || "None"}</p>
    </div>

    ${country.mapLink ? `<a class="map-link" href="${country.mapLink}" target="_blank" rel="noopener">Open in Google Maps</a>` : ""}
  `;
}

function closeDetail() {
  countryDetail.style.display = "none";
  countryDetail.innerHTML = "";
  countryGrid.style.display = "grid";

  if (statusText) {
    statusText.style.display = "block";
  }

  if (window.location.hash) {
    history.pushState("", document.title, window.location.pathname + window.location.search);
  }
}

countryGrid.addEventListener("click", function (event) {
  const target = event.target.closest("[data-code]");

  if (!target) return;

  const code = target.getAttribute("data-code");
  showCountryDetail(code);
});

countryDetail.addEventListener("click", function (event) {
  if (event.target.id === "backBtn") {
    closeDetail();
  }
});

if (searchInput) {
  searchInput.addEventListener("input", renderCountries);
}

if (regionFilter) {
  regionFilter.addEventListener("change", renderCountries);
}

fetchCountries();