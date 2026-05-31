/* =========================
   UrbanWear Store App
========================= */


/* =========================
   Hero Slider
========================= */

const slides =
  document.querySelectorAll(".slide");

const nextButton =
  document.querySelector(".next");

const previousButton =
  document.querySelector(".prev");

let currentSlide = 0;
let sliderInterval;


function showSlide(index) {
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  if (slides[index]) {
    slides[index].classList.add("active");
  }
}


function nextSlide() {
  currentSlide =
    (currentSlide + 1) %
    slides.length;

  showSlide(currentSlide);
}


function previousSlide() {
  currentSlide =
    (
      currentSlide -
      1 +
      slides.length
    ) %
    slides.length;

  showSlide(currentSlide);
}


function resetSliderInterval() {
  clearInterval(sliderInterval);

  sliderInterval =
    setInterval(nextSlide, 4000);
}


if (
  slides.length > 0 &&
  nextButton &&
  previousButton
) {
  sliderInterval =
    setInterval(nextSlide, 4000);

  nextButton.addEventListener(
    "click",
    () => {
      nextSlide();
      resetSliderInterval();
    }
  );

  previousButton.addEventListener(
    "click",
    () => {
      previousSlide();
      resetSliderInterval();
    }
  );
}


/* =========================
   Cart Storage
========================= */

const CART_STORAGE_KEY =
  "urbanwear-cart";


function getCart() {
  try {
    const storedCart =
      localStorage.getItem(
        CART_STORAGE_KEY
      );

    return storedCart
      ? JSON.parse(storedCart)
      : [];
  } catch (error) {
    console.error(
      "Unable to read cart:",
      error
    );

    return [];
  }
}


function saveCart(cart) {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(cart)
  );

  updateCartCounter();
}


function formatPrice(price) {
  return `€${price.toFixed(2)}`;
}


/* =========================
   Product Stock
========================= */

function getCartQuantity(productId) {
  const cart = getCart();

  const selectedItem =
    cart.find(
      (item) =>
        item.id === productId
    );

  return selectedItem
    ? selectedItem.quantity
    : 0;
}


/* =========================
   Add to Cart
========================= */

function addToCart(productId) {
  const selectedProduct =
    products[productId];

  if (!selectedProduct) {
    return false;
  }

  const cart = getCart();

  const existingProduct =
    cart.find(
      (item) =>
        item.id === productId
    );

  const currentQuantity =
    existingProduct
      ? existingProduct.quantity
      : 0;

  if (
    currentQuantity >=
    selectedProduct.stock
  ) {
    return false;
  }

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      ...selectedProduct,
      quantity: 1
    });
  }

  saveCart(cart);

  return true;
}


/* =========================
   Product Catalog
========================= */

const productGrid =
  document.querySelector(
    "#product-grid"
  );

const productSearch =
  document.querySelector(
    "#product-search"
  );

const filterButtons =
  document.querySelectorAll(
    "[data-category]"
  );

const noResultsMessage =
  document.querySelector(
    "#no-results"
  );

let activeCategory = "all";


function createProductCard(product) {
  const badge = product.badge
    ? `
      <span class="product-badge">
        ${product.badge}
      </span>
    `
    : "";

  const cartQuantity =
    getCartQuantity(product.id);

  const remainingStock =
    Math.max(
      product.stock -
      cartQuantity,
      0
    );

  const isOutOfStock =
    remainingStock === 0;

  const lowStockClass =
    remainingStock <= 3
      ? "low-stock"
      : "";

  return `
    <article class="product-card">

      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
        />

        ${badge}

      </div>


      <div class="product-info">

        <h3>
          ${product.name}
        </h3>

        <p class="category">
          ${product.category}
        </p>

        <p class="price">
          ${formatPrice(
            product.price
          )}
        </p>

        <p class="
          stock-message
          ${lowStockClass}
        ">
          ${
            isOutOfStock
              ? "Out of stock"
              : `${remainingStock} items available`
          }
        </p>

        <button
          type="button"
          data-add-to-cart="
            ${product.id}
          "
          ${
            isOutOfStock
              ? "disabled"
              : ""
          }
        >
          ${
            isOutOfStock
              ? "Out of Stock"
              : "Add to Cart"
          }
        </button>

      </div>

    </article>
  `;
}


function renderProducts() {
  if (!productGrid) {
    return;
  }

  const searchTerm =
    productSearch
      ? productSearch
          .value
          .trim()
          .toLowerCase()
      : "";

  const filteredProducts =
    Object
      .values(products)
      .filter((product) => {
        const productCategory =
          product
            .category
            .toLowerCase();

        const productName =
          product
            .name
            .toLowerCase();

        const matchesCategory =
          activeCategory === "all" ||
          productCategory ===
            activeCategory;

        const matchesSearch =
          productName.includes(
            searchTerm
          ) ||
          productCategory.includes(
            searchTerm
          );

        return (
          matchesCategory &&
          matchesSearch
        );
      });

  productGrid.innerHTML =
    filteredProducts
      .map(createProductCard)
      .join("");

  if (noResultsMessage) {
    noResultsMessage.hidden =
      filteredProducts.length > 0;
  }
}


if (productGrid) {
  renderProducts();

  productGrid.addEventListener(
    "click",
    (event) => {
      const button =
        event.target.closest(
          "[data-add-to-cart]"
        );

      if (!button) {
        return;
      }

      const productId =
        button
          .dataset
          .addToCart
          .trim();

      const wasAdded =
        addToCart(productId);

      if (!wasAdded) {
        return;
      }

      button.textContent =
        "Added ✓";

      button.disabled = true;

      setTimeout(() => {
        renderProducts();
      }, 700);
    }
  );
}


if (productSearch) {
  productSearch.addEventListener(
    "input",
    renderProducts
  );
}


filterButtons.forEach((button) => {
  button.addEventListener(
    "click",
    () => {
      filterButtons.forEach(
        (currentButton) => {
          currentButton
            .classList
            .remove("active");
        }
      );

      button
        .classList
        .add("active");

      activeCategory =
        button.dataset.category;

      renderProducts();
    }
  );
});


/* =========================
   Cart Counter
========================= */

function updateCartCounter() {
  const cart = getCart();

  const totalItems =
    cart.reduce(
      (total, item) => {
        return (
          total +
          item.quantity
        );
      },
      0
    );

  document
    .querySelectorAll(
      "[data-cart-count]"
    )
    .forEach((counter) => {
      counter.textContent =
        totalItems;
    });
}


/* =========================
   Cart Page
========================= */

const cartContent =
  document.querySelector(
    "#cart-content"
  );


function calculateCartTotal(cart) {
  return cart.reduce(
    (total, item) => {
      return (
        total +
        item.price *
        item.quantity
      );
    },
    0
  );
}


function renderCart() {
  if (!cartContent) {
    return;
  }

  const cart = getCart();

  const subtotalElement =
    document.querySelector(
      "#cart-subtotal"
    );

  const totalElement =
    document.querySelector(
      "#cart-total"
    );

  if (cart.length === 0) {
    cartContent.innerHTML = `
      <div class="empty-cart">

        <h2>
          Your cart is empty
        </h2>

        <p>
          Add some UrbanWear
          products to continue.
        </p>

        <a
          class="
            primary-button
            dark-button
          "
          href="index.html"
        >
          Explore Products
        </a>

      </div>
    `;

    if (subtotalElement) {
      subtotalElement.textContent =
        "€0.00";
    }

    if (totalElement) {
      totalElement.textContent =
        "€0.00";
    }

    return;
  }

  cartContent.innerHTML =
    cart
      .map((item) => {
        const selectedProduct =
          products[item.id];

        const maxStock =
          selectedProduct
            ? selectedProduct.stock
            : item.stock;

        const cannotIncrease =
          item.quantity >=
          maxStock;

        return `
          <article class="cart-item">

            <img
              src="${item.image}"
              alt="${item.name}"
            />


            <div class="
              cart-item-details
            ">

              <p class="category">
                ${item.category}
              </p>

              <h3>
                ${item.name}
              </h3>

              <p class="
                cart-item-price
              ">
                ${formatPrice(
                  item.price
                )}
              </p>

            </div>


            <div class="
              quantity-controls
            ">

              <button
                type="button"
                data-action="decrease"
                data-product-id="
                  ${item.id}
                "
              >
                −
              </button>

              <span>
                ${item.quantity}
              </span>

              <button
                type="button"
                data-action="increase"
                data-product-id="
                  ${item.id}
                "
                ${
                  cannotIncrease
                    ? "disabled"
                    : ""
                }
              >
                +
              </button>

            </div>


            <strong class="
              cart-item-total
            ">
              ${formatPrice(
                item.price *
                item.quantity
              )}
            </strong>


            <button
              class="remove-button"
              type="button"
              data-action="remove"
              data-product-id="
                ${item.id}
              "
              aria-label="
                Remove ${item.name}
              "
            >
              ×
            </button>

          </article>
        `;
      })
      .join("");

  const total =
    calculateCartTotal(cart);

  if (subtotalElement) {
    subtotalElement.textContent =
      formatPrice(total);
  }

  if (totalElement) {
    totalElement.textContent =
      formatPrice(total);
  }
}


/* =========================
   Cart Actions
========================= */

function changeQuantity(
  productId,
  quantityChange
) {
  const cart = getCart();

  const selectedCartItem =
    cart.find(
      (item) =>
        item.id === productId
    );

  const selectedProduct =
    products[productId];

  if (
    !selectedCartItem ||
    !selectedProduct
  ) {
    return;
  }

  const newQuantity =
    selectedCartItem.quantity +
    quantityChange;

  if (
    newQuantity >
    selectedProduct.stock
  ) {
    return;
  }

  selectedCartItem.quantity =
    newQuantity;

  const updatedCart =
    cart.filter(
      (item) =>
        item.quantity > 0
    );

  saveCart(updatedCart);
  renderCart();
}


function removeProduct(productId) {
  const cart = getCart();

  const updatedCart =
    cart.filter(
      (item) =>
        item.id !== productId
    );

  saveCart(updatedCart);
  renderCart();
}


if (cartContent) {
  cartContent.addEventListener(
    "click",
    (event) => {
      const button =
        event.target.closest(
          "button"
        );

      if (!button) {
        return;
      }

      const action =
        button.dataset.action;

      const productId =
        button
          .dataset
          .productId
          ?.trim();

      if (!productId) {
        return;
      }

      if (action === "increase") {
        changeQuantity(
          productId,
          1
        );
      }

      if (action === "decrease") {
        changeQuantity(
          productId,
          -1
        );
      }

      if (action === "remove") {
        removeProduct(
          productId
        );
      }
    }
  );
}


/* =========================
   Checkout Demo
========================= */

const checkoutButton =
  document.querySelector(
    "#checkout-button"
  );


if (checkoutButton) {
  checkoutButton.addEventListener(
    "click",
    () => {
      const cart = getCart();

      if (cart.length === 0) {
        alert(
          "Your cart is empty."
        );

        return;
      }

      alert(
        "Checkout will be added in the next version."
      );
    }
  );
}


/* =========================
   Initial Load
========================= */

updateCartCounter();
renderProducts();
renderCart();