const storageKey = "vitrina-cart";

const formatPrice = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const getCart = () => JSON.parse(localStorage.getItem(storageKey) || "[]");

const saveCart = (cart) =>
  localStorage.setItem(storageKey, JSON.stringify(cart));

const updateCartBadge = () => {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;
  const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = total;
};

const createProductCard = (product) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="product-info">
      <h3>${product.name}</h3>
      <span class="price">${formatPrice(product.price)}</span>
      <span>${product.material}</span>
    </div>
  `;
  card.addEventListener("click", () => {
    window.location.href = `product.html?id=${product.id}`;
  });
  return card;
};

const renderHighlights = (list) => {
  const grid = document.getElementById("highlights-grid");
  if (!grid) return;
  grid.innerHTML = "";
  list.forEach((product) => grid.appendChild(createProductCard(product)));
};

const renderWeekCollection = () => {
  const grid = document.getElementById("week-grid");
  if (!grid) return;
  grid.innerHTML = "";
  products.slice(0, 3).forEach((product) =>
    grid.appendChild(createProductCard(product))
  );
};

const filterProducts = () => {
  const searchInput = document.getElementById("search-input");
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";
  const filtered = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory =
      !filterProducts.currentCategory ||
      product.category === filterProducts.currentCategory;
    return matchesName && matchesCategory;
  });
  renderHighlights(filtered.slice(0, 8));
};

filterProducts.currentCategory = "";

const setupFilters = () => {
  const categoryCards = document.querySelectorAll(".category-card");
  const navLinks = document.querySelectorAll(".nav-links a[data-category]");
  const searchInput = document.getElementById("search-input");

  const handleCategory = (category) => {
    filterProducts.currentCategory = category;
    filterProducts();
  };

  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      handleCategory(card.dataset.category);
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      handleCategory(link.dataset.category);
      document.getElementById("destaques")?.scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => filterProducts());
  }
};

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderHighlights(products.slice(0, 8));
  renderWeekCollection();
  setupFilters();
});
