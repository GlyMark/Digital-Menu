const translations = {
  pt: {
    contact: "Contactar", heroEyebrow: "COZINHA COM IDENTIDADE",
    heroTitle: "Uma experiência<br><em>cheia de sabor.</em>",
    heroText: "Ingredientes seleccionados, receitas especiais e momentos que merecem ser partilhados.",
    exploreMenu: "Explorar o menu", ourMenu: "A NOSSA SELECÇÃO", menuTitle: "Descubra o menu",
    menuSubtitle: "Escolha o seu próximo momento favorito.", searchPlaceholder: "Pesquisar no menu...",
    loading: "A preparar o menu...", empty: "Não encontrámos produtos. Experimente outra pesquisa.",
    order: "Pedir pelo WhatsApp", visitEyebrow: "ESTAMOS À SUA ESPERA",
    visitTitle: "A mesa está pronta.", visitText: "Fale connosco para informações, reservas ou pedidos.",
    talkWhatsapp: "Falar pelo WhatsApp", footerText: "Boa comida. Boas conversas. Bons momentos."
  },
  en: {
    contact: "Contact", heroEyebrow: "CUISINE WITH CHARACTER",
    heroTitle: "An experience<br><em>full of flavour.</em>",
    heroText: "Selected ingredients, special recipes and moments worth sharing.",
    exploreMenu: "Explore the menu", ourMenu: "OUR SELECTION", menuTitle: "Discover the menu",
    menuSubtitle: "Choose your next favourite moment.", searchPlaceholder: "Search the menu...",
    loading: "Preparing the menu...", empty: "No products found. Try another search.",
    order: "Order on WhatsApp", visitEyebrow: "WE ARE WAITING FOR YOU",
    visitTitle: "Your table is ready.", visitText: "Contact us for information, reservations or orders.",
    talkWhatsapp: "Chat on WhatsApp", footerText: "Good food. Good conversations. Good moments."
  }
};

let menuData = null;
let currentLanguage = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "pt";
let activeCategory = "all";

const $ = (selector) => document.querySelector(selector);

function whatsappUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function applyLanguage() {
  const t = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (t[key]) element.innerHTML = t[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (t[key]) element.placeholder = t[key];
  });
  $("#languageToggle").textContent = currentLanguage === "pt" ? "EN" : "PT";
  if (menuData) {
    $("#announcement").textContent = menuData.restaurant.announcement[currentLanguage];
    renderCategories();
    renderProducts();
  }
}

function renderCategories() {
  const container = $("#categoryList");
  container.innerHTML = "";
  menuData.categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-button${activeCategory === category.id ? " active" : ""}`;
    button.textContent = category.name[currentLanguage];
    button.addEventListener("click", () => {
      activeCategory = category.id;
      renderCategories();
      renderProducts();
    });
    container.appendChild(button);
  });
}

function formatPrice(price) {
  return `${Number(price).toLocaleString(currentLanguage === "pt" ? "pt-MZ" : "en-GB")} ${menuData.restaurant.currency}`;
}

function renderProducts() {
  const grid = $("#menuGrid");
  const search = $("#searchInput").value.trim().toLocaleLowerCase();
  const products = menuData.products.filter((product) => {
    const categoryMatch = activeCategory === "all" || product.category === activeCategory;
    const searchable = `${product.name[currentLanguage]} ${product.description[currentLanguage]}`.toLocaleLowerCase();
    return categoryMatch && searchable.includes(search);
  });

  grid.innerHTML = "";
  $("#emptyState").classList.toggle("hidden", products.length !== 0);

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "card-image-wrap";

    const image = document.createElement("img");
    image.className = "card-image";
    image.src = product.image;
    image.alt = product.name[currentLanguage];
    image.loading = "lazy";
    image.onerror = () => {
      image.src = "https://placehold.co/800x600/f1eee6/777?text=GlyMark+Menu";
    };

    const category = menuData.categories.find((item) => item.id === product.category);
    const categoryTag = document.createElement("span");
    categoryTag.className = "card-category";
    categoryTag.textContent = category ? category.name[currentLanguage] : "";

    imageWrap.append(image, categoryTag);

    const content = document.createElement("div");
    content.className = "card-content";
    const titleRow = document.createElement("div");
    titleRow.className = "card-title-row";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = product.name[currentLanguage];

    const price = document.createElement("span");
    price.className = "card-price";
    price.textContent = formatPrice(product.price);
    titleRow.append(title, price);

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = product.description[currentLanguage];

    const order = document.createElement("a");
    order.className = "order-link";
    order.href = whatsappUrl(menuData.restaurant.whatsapp,
      currentLanguage === "pt"
        ? `Olá! Gostaria de fazer um pedido: ${product.name.pt} (${formatPrice(product.price)}).`
        : `Hello! I would like to order: ${product.name.en} (${formatPrice(product.price)}).`);
    order.target = "_blank";
    order.rel = "noopener";
    order.innerHTML = `<span>${translations[currentLanguage].order}</span><span>↗</span>`;

    content.append(titleRow, description, order);
    card.append(imageWrap, content);
    grid.appendChild(card);
  });
}

async function startMenu() {
  try {
    const response = await fetch("data/menu.json");
    if (!response.ok) throw new Error("Não foi possível carregar data/menu.json");
    menuData = await response.json();

    const contactMessage = currentLanguage === "pt"
      ? "Olá! Gostaria de obter mais informações."
      : "Hello! I would like more information.";
    const contactLink = whatsappUrl(menuData.restaurant.whatsapp, contactMessage);

    ["headerWhatsapp", "visitWhatsapp", "floatingWhatsapp"].forEach((id) => {
      document.getElementById(id).href = contactLink;
    });

    applyLanguage();
  } catch (error) {
    $("#menuGrid").innerHTML = `<p class="loading">Não foi possível carregar o menu. Abra o projecto através de um servidor local e confirme o ficheiro data/menu.json.</p>`;
    console.error(error);
  }
}

$("#languageToggle").addEventListener("click", () => {
  currentLanguage = currentLanguage === "pt" ? "en" : "pt";
  const url = new URL(window.location.href);
  url.searchParams.set("lang", currentLanguage);
  window.history.replaceState({}, "", url);
  applyLanguage();
});

$("#searchInput").addEventListener("input", renderProducts);
startMenu();
