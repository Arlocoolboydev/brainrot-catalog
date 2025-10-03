// Example placeholder catalog items
const stock = [
  {
    id: 1,
    name: "Zombie",
    rank: "Common",
    price: 100,
    status: "for_sale",
    mutations: ["Fast Decay", "Extra Arm"]
  },
  {
    id: 2,
    name: "Zombie",
    rank: "Common",
    price: 120,
    status: "for_sale",
    mutations: ["Double Jump"]
  },
  {
    id: 3,
    name: "Ghoul",
    rank: "Rare",
    price: 250,
    status: "offer_only",
    mutations: ["Shadow Cloak"]
  },
  {
    id: 4,
    name: "BrainGod",
    rank: "Mythic",
    price: 1000,
    status: "off_sale",
    mutations: []
  }
];

const catalog = document.getElementById("catalog");
const searchBar = document.getElementById("searchBar");

// Render catalog
function renderCatalog(filter = "") {
  catalog.innerHTML = "";
  stock
    .filter(item => item.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p>Rank: ${item.rank}</p>
        <p>Price: $${item.price}</p>
        <p>Status: ${item.status}</p>
        <p>Mutations: ${item.mutations.join(", ") || "None"}</p>
        <button class="${item.status}" onclick="addToCheckout(${item.id})">
          ${item.status === "for_sale" ? "Buy" : item.status === "offer_only" ? "Make Offer" : "Off Sale"}
        </button>
      `;
      catalog.appendChild(card);
    });
}

let selectedItems = [];
function addToCheckout(id) {
  const item = stock.find(i => i.id === id);
  if (item && item.status !== "off_sale") {
    selectedItems.push(item);
    alert(item.name + " added to checkout!");
  }
}

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const messageDiv = document.getElementById("orderMessage");

  if (selectedItems.length === 0) {
    messageDiv.innerText = "Please add items before confirming.";
    return;
  }

  messageDiv.innerText = `Order confirmed for ${username}. You will receive a message soon with server link.`;

  // Here you'd send the order to your backend (Supabase)
});

// Search bar handler
searchBar.addEventListener("input", (e) => {
  renderCatalog(e.target.value);
});

renderCatalog();
