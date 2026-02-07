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

const renderProduct = (product) => {
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-price").textContent = formatPrice(product.price);
  document.getElementById("product-material").textContent = product.material;
  document.getElementById("product-image").src = product.image;
};

const setupAddToCart = (product) => {
  const button = document.getElementById("add-to-cart");
  button.addEventListener("click", () => {
    const cart = getCart();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id: product.id, quantity: 1 });
    }
    saveCart(cart);
    updateCartBadge();
  });
};

const renderRelated = (currentId) => {
  const grid = document.getElementById("related-grid");
  const related = products.filter((item) => item.id !== currentId).slice(0, 4);
  related.forEach((product) => grid.appendChild(createProductCard(product)));
};

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const product = products.find((item) => item.id === id) || products[0];
  renderProduct(product);
  setupAddToCart(product);
  renderRelated(product.id);
});
