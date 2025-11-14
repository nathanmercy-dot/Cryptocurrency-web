const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false";

const container = document.getElementById("crypto-container");
const searchInput = document.getElementById("search");

let cryptos = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

async function fetchCryptos() {
  try {
    const res = await fetch(API_URL);
    cryptos = await res.json();
    displayCryptos(cryptos);
  } catch (err) {
    console.error("Error fetching data:", err);
  }
}

function displayCryptos(data) {
  container.innerHTML = "";

  const searchTerm = searchInput.value.toLowerCase();

  data
    .filter((c) => c.name.toLowerCase().includes(searchTerm))
    .forEach((crypto) => {
      const card = document.createElement("div");
      card.classList.add("card");

      const isFavorite = favorites.includes(crypto.id);

      card.innerHTML = `
        <img src="${crypto.image}" alt="${crypto.name}" class="crypto-logo">
        <h2>${crypto.name} (${crypto.symbol.toUpperCase()})</h2>
        <p> Price: $${crypto.current_price.toLocaleString()}</p>
        <p> 24h Change: ${crypto.price_change_percentage_24h.toFixed(2)}%</p>
        <p> Market Cap: $${crypto.market_cap.toLocaleString()}</p>
        <button class="favorite-btn ${isFavorite ? "saved" : ""}" data-id="${
        crypto.id
      }">
          ${isFavorite ? "Saved" : "Save"}
        </button>
      `;

      container.appendChild(card);
    });

  document.querySelectorAll(".favorite-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (favorites.includes(id)) {
        favorites = favorites.filter((f) => f !== id);
      } else {
        favorites.push(id);
      }
      localStorage.setItem("favorites", JSON.stringify(favorites));
      displayCryptos(cryptos);
    });
  });
}

searchInput.addEventListener("input", () => displayCryptos(cryptos));

fetchCryptos();
