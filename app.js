const menuItems = [
  {
    name: "Sweet Corn Soup",
    category: "Soups",
    kind: "food",
    diet: "Veg",
    spice: "Mild",
    price: "4.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/f802c63b113e316333d4882aeee03008.webp",
    description: "Sweet corn, carrots, spring onion, and light Indian seasoning."
  },
  {
    name: "Hot & Sour Chicken Soup",
    category: "Soups",
    kind: "food",
    diet: "Non-veg",
    spice: "Medium",
    price: "5.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/5b4bdcdaf3dc915ce4e7396479c88cad.webp",
    description: "Tangy chicken soup with vegetables, soy, vinegar, and spice."
  },
  {
    name: "Paneer Pakora",
    category: "Starters",
    kind: "food",
    diet: "Veg",
    spice: "Mild",
    price: "6.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/2e42d400aed7f2e51bfb00b8f5ddf8e4.webp",
    description: "Crisp paneer fritters with chutney for a quick table snack."
  },
  {
    name: "Chicken 65",
    category: "Starters",
    kind: "food",
    diet: "Non-veg",
    spice: "Hot",
    price: "7.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/8d3b24bcf198b70ee5c3857562031e6a.webp",
    description: "Spiced fried chicken with curry leaves, chili, and a sharp finish."
  },
  {
    name: "Samosa Chaat",
    category: "Chaat & Street Food",
    kind: "food",
    diet: "Veg",
    spice: "Medium",
    price: "7.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/e10e196ec6b7df28eb193cba61c46760.webp",
    description: "Crushed samosa, chickpeas, yogurt, chutneys, onions, and sev."
  },
  {
    name: "Pani Puri",
    category: "Chaat & Street Food",
    kind: "food",
    diet: "Veg",
    spice: "Medium",
    price: "6.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/182fcb2f48c3a93358e2022b0290b6d6.webp",
    description: "Crisp puri shells with potato, chickpea, chutney, and spiced water."
  },
  {
    name: "Chicken Biryani",
    category: "Biryani & Rice",
    kind: "food",
    diet: "Non-veg",
    spice: "Medium",
    price: "13.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/21ac8a43d3391052515dcbd37a770bd8.png",
    description: "Fragrant basmati rice layered with chicken, herbs, spices, and raita."
  },
  {
    name: "Vegetable Biryani",
    category: "Biryani & Rice",
    kind: "food",
    diet: "Veg",
    spice: "Medium",
    price: "11.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/4a1e3c155a9038d3f7700a1cc20ac116.png",
    description: "Basmati rice, mixed vegetables, warm spices, fried onion, and raita."
  },
  {
    name: "Masala Dosa",
    category: "South Indian",
    kind: "food",
    diet: "Veg",
    spice: "Mild",
    price: "9.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/c266d23f624ccdc10b5aa93a3a60931e.webp",
    description: "Crisp rice crepe filled with potato masala, chutney, and sambar."
  },
  {
    name: "Idli Sambar",
    category: "South Indian",
    kind: "food",
    diet: "Veg",
    spice: "Mild",
    price: "7.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/047bb9fc54ab006068a3ec3cfc32a39e.webp",
    description: "Soft steamed idli with lentil sambar and coconut chutney."
  },
  {
    name: "Dal Batti",
    category: "Main Course",
    kind: "food",
    diet: "Veg",
    spice: "Mild",
    price: "12.95",
    image: "https://www.bits-and-bites.nl/assets/img/ourSignature-dalbati.png",
    description: "Rajasthani lentils with baked batti, ghee, onions, and chutney."
  },
  {
    name: "Butter Chicken",
    category: "Main Course",
    kind: "food",
    diet: "Non-veg",
    spice: "Mild",
    price: "14.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/f4d7773f37905ddcd45ee7dfaade02cb.webp",
    description: "Creamy tomato curry with chicken, fenugreek, and warming spices."
  },
  {
    name: "Veg Hakka Noodles",
    category: "Noodles",
    kind: "food",
    diet: "Veg",
    spice: "Medium",
    price: "9.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/cd893cfc95dd3f259fec9bf96d3b00c8.webp",
    description: "Indo-Chinese noodles tossed with vegetables, soy, and garlic."
  },
  {
    name: "Gulab Jamun",
    category: "Desserts",
    kind: "food",
    diet: "Veg",
    spice: "Sweet",
    price: "4.95",
    image: "https://de34ejuyb01ct.cloudfront.net/products/aecd7aec8b984bd206744f1d0485b67b.webp",
    description: "Warm milk dumplings soaked in cardamom syrup."
  },
  {
    name: "Mango Lassi",
    category: "Drinks",
    kind: "drinks",
    diet: "Veg",
    spice: "Sweet",
    price: "4.50",
    image: "https://de34ejuyb01ct.cloudfront.net/products/522c6f3d340b8b00a4021f9d7fb7e6cb.png",
    description: "Creamy yogurt drink blended with mango."
  },
  {
    name: "Masala Chai",
    category: "Drinks",
    kind: "drinks",
    diet: "Veg",
    spice: "Warm",
    price: "3.50",
    image: "https://www.bits-and-bites.nl/assets/img/drinks.jpg",
    description: "Tea brewed with milk, ginger, cardamom, and masala spices."
  }
];

const categoryOrder = [
  "All",
  "Soups",
  "Starters",
  "Chaat & Street Food",
  "Biryani & Rice",
  "South Indian",
  "Main Course",
  "Noodles",
  "Desserts",
  "Drinks"
];

const state = {
  category: "All",
  kind: "all",
  search: ""
};

const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const menuGrid = document.querySelector("#menuGrid");
const categoryStrip = document.querySelector("#categoryStrip");
const menuSearch = document.querySelector("#menuSearch");
const menuCount = document.querySelector("#menuCount");
const clearFilters = document.querySelector("#clearFilters");
const kindButtons = [...document.querySelectorAll("[data-kind]")];
const quickChips = [...document.querySelectorAll("[data-jump-category]")];

function setDateMinimums() {
  const today = new Date().toISOString().split("T")[0];
  document.querySelectorAll('input[type="date"]').forEach((input) => {
    input.min = today;
    if (!input.value) {
      input.value = today;
    }
  });
}

function toggleNavigation() {
  const isOpen = navPanel.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

function closeNavigation() {
  navPanel.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

function createCategoryButtons() {
  categoryStrip.innerHTML = "";
  categoryOrder.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-button";
    button.dataset.category = category;
    button.textContent = category;
    button.addEventListener("click", () => {
      state.category = category;
      renderMenu();
    });
    categoryStrip.append(button);
  });
}

function currency(price) {
  return `&euro;${price.replace(".", ",")}`;
}

function visibleItems() {
  return menuItems.filter((item) => {
    const matchesCategory = state.category === "All" || item.category === state.category;
    const matchesKind = state.kind === "all" || item.kind === state.kind;
    const haystack = `${item.name} ${item.category} ${item.description} ${item.diet} ${item.spice}`.toLowerCase();
    const matchesSearch = haystack.includes(state.search.trim().toLowerCase());
    return matchesCategory && matchesKind && matchesSearch;
  });
}

function renderMenu() {
  const items = visibleItems();

  document.querySelectorAll(".category-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === state.category);
  });

  kindButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.kind === state.kind);
  });

  menuCount.textContent = `${items.length} ${items.length === 1 ? "dish" : "dishes"}`;
  menuGrid.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No dishes match those filters.";
    menuGrid.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "dish-card";
    article.innerHTML = `
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="dish-body">
        <div class="dish-meta">
          <span class="badge ${item.diet === "Non-veg" ? "nonveg" : ""}">${item.diet}</span>
          <span class="badge spice">${item.spice}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="dish-footer">
          <span class="price">${currency(item.price)}</span>
          <span class="category-label">${item.category}</span>
        </div>
      </div>
    `;
    fragment.append(article);
  });

  menuGrid.append(fragment);
}

function resetFilters() {
  state.category = "All";
  state.kind = "all";
  state.search = "";
  menuSearch.value = "";
  renderMenu();
}

function handleFormSubmit(event, successId) {
  event.preventDefault();
  const form = event.currentTarget;

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const success = document.querySelector(successId);
  success.hidden = false;
  success.focus?.();
  form.querySelector("button[type='submit']").textContent = "Request ready";
}

navToggle.addEventListener("click", toggleNavigation);

document.querySelectorAll(".nav-panel a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

kindButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.kind = button.dataset.kind;
    renderMenu();
  });
});

menuSearch.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderMenu();
});

clearFilters.addEventListener("click", resetFilters);

quickChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.category = chip.dataset.jumpCategory;
    state.kind = "all";
    state.search = "";
    menuSearch.value = "";
    window.setTimeout(renderMenu, 0);
  });
});

document.querySelector("#reservationForm").addEventListener("submit", (event) => {
  handleFormSubmit(event, "#reservationSuccess");
});

document.querySelector("#cateringForm").addEventListener("submit", (event) => {
  handleFormSubmit(event, "#cateringSuccess");
});

setDateMinimums();
createCategoryButtons();
renderMenu();
