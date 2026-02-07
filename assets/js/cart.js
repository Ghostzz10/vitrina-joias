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

const updateTotals = (items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? 40 : 0;
  const total = subtotal + shipping;

  const subtotalEl = document.getElementById("subtotal");
  const shippingEl = document.getElementById("shipping");
  const totalEl = document.getElementById("total");

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
};

const renderCart = () => {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;

  const cart = getCart();
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Seu carrinho está vazio no momento.</p>";
    updateTotals([]);
    return;
  }

  const items = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean);

  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.product.image}" alt="${item.product.name}" />
      <div>
        <h3>${item.product.name}</h3>
        <p class="price">${formatPrice(item.product.price)}</p>
        <button class="btn" data-remove>Remover item</button>
      </div>
      <div>
        <div class="quantity-controls">
          <button type="button" data-decrease>-</button>
          <span>${item.quantity}</span>
          <button type="button" data-increase>+</button>
        </div>
      </div>
    `;

    row.querySelector("[data-increase]").addEventListener("click", () => {
      item.quantity += 1;
      updateItem(item);
    });

    row.querySelector("[data-decrease]").addEventListener("click", () => {
      item.quantity = Math.max(1, item.quantity - 1);
      updateItem(item);
    });

    row.querySelector("[data-remove]").addEventListener("click", () => {
      removeItem(item.id);
    });

    cartItems.appendChild(row);
  });

  updateTotals(items);
};

const updateItem = (item) => {
  const cart = getCart();
  const target = cart.find((entry) => entry.id === item.id);
  if (target) {
    target.quantity = item.quantity;
    saveCart(cart);
    renderCart();
    updateCartBadge();
  }
};

const removeItem = (id) => {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  renderCart();
  updateCartBadge();
};

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCart();
});
