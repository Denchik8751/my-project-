const products = [
  {
    id: 1,
    name: "Беспроводные наушники",
    description: "Чистый звук и комфорт для музыки, игр и звонков.",
    price: 5490,
    image: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Умная колонка",
    description: "Голосовое управление, музыка и умный помощник дома.",
    price: 7990,
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Портативная зарядка",
    description: "Быстрая подзарядка для смартфонов в дороге.",
    price: 2290,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Смарт-часы",
    description: "Отслеживание активности, уведомления и стильный дизайн.",
    price: 9990,
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=900&q=80",
  },
];

const cart = new Map();
const productGrid = document.getElementById("productGrid");
const cartButton = document.getElementById("cartButton");
const bulkAddButton = document.getElementById("bulkAddButton");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" />
        <div class="content">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price">${formatPrice(product.price)}</div>
          <button type="button" class="add-to-cart" data-id="${product.id}">Добавить в корзину</button>
        </div>
      </article>`
    )
    .join("");
}

productGrid.addEventListener("click", (event) => {
  const target = event.target;
  const button = target instanceof Element ? target.closest("button.add-to-cart") : null;
  if (!button || !productGrid.contains(button)) {
    return;
  }

  const id = Number(button.dataset.id);
  if (Number.isNaN(id)) {
    console.warn("Неверный идентификатор товара для корзины", button.dataset.id);
    return;
  }

  addToCart(id);
});

function updateCartCount() {
  let totalCount = 0;
  cart.forEach((quantity) => (totalCount += quantity));
  cartCount.textContent = totalCount;
}

function updateCartTotal() {
  let total = 0;
  cart.forEach((quantity, id) => {
    const product = products.find((item) => item.id === id);
    total += product.price * quantity;
  });
  cartTotal.textContent = formatPrice(total);
}

function renderCart() {
  if (cart.size === 0) {
    cartItems.innerHTML = "<p>Корзина пуста. Добавьте товар из каталога.</p>";
    updateCartTotal();
    return;
  }

  cartItems.innerHTML = Array.from(cart.entries())
    .map(([id, quantity]) => {
      const product = products.find((item) => item.id === id);
      return `
      <div class="cart-item">
        <div>
          <h4>${product.name}</h4>
          <span>${quantity} × ${formatPrice(product.price)}</span>
        </div>
        <div class="item-actions">
          <span>${formatPrice(product.price * quantity)}</span>
          <button data-id="${id}" class="remove-item">Удалить</button>
        </div>
      </div>`;
    })
    .join("");

  cartItems.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      removeFromCart(id);
    });
  });

  updateCartTotal();
}

function addToCart(id, quantity = 1) {
  const product = products.find((item) => item.id === id);
  if (!product) {
    console.warn("Попытка добавить в корзину несуществующий товар", id);
    return;
  }

  cart.set(id, (cart.get(id) || 0) + quantity);
  updateCartCount();
  renderCart();
  openCart();
}

bulkAddButton.addEventListener("click", () => {
  products.forEach((product) => {
    cart.set(product.id, (cart.get(product.id) || 0) + 10);
  });
  updateCartCount();
  renderCart();
  openCart();
});

function removeFromCart(id) {
  cart.delete(id);
  updateCartCount();
  renderCart();
}

function openCart() {
  cartModal.classList.add("open");
  cartModal.setAttribute("aria-hidden", "false");
}

function closeCartModal() {
  cartModal.classList.remove("open");
  cartModal.setAttribute("aria-hidden", "true");
}

cartButton.addEventListener("click", () => {
  renderCart();
  openCart();
});

closeCart.addEventListener("click", closeCartModal);
cartModal.addEventListener("click", (event) => {
  if (event.target === cartModal) {
    closeCartModal();
  }
});

checkoutButton.addEventListener("click", () => {
  if (cart.size === 0) {
    alert("Корзина пуста. Добавьте товар перед оформлением заказа.");
    return;
  }
  alert("Спасибо за заказ! Ваша корзина очищена.");
  cart.clear();
  updateCartCount();
  renderCart();
});

renderProducts();
renderCart();
renderCart();
