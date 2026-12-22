// Replace these URLs with your actual Amazon S3 Object URLs!
const products = [
  {
    id: 1,
    name: "Air Velocity Runner",
    price: 79.99,
    description: "Lightweight running shoes built for speed and all-day comfort.",
    image: "https://estore-images-abdullah-2026.s3.ap-southeast-2.amazonaws.com/comforter.jpg"
  },
  {
    id: 2,
    name: "Urban Classic Sneaker",
    price: 64.50,
    description: "Minimalist everyday sneakers that pair with any casual outfit.",
    image: "https://estore-images-abdullah-2026.s3.ap-southeast-2.amazonaws.com/nike.jpg"
  },
  {
    id: 3,
    name: "TrailGrip Pro Boot",
    price: 110.00,
    description: "Durable outdoor footwear with high-traction soles for tough terrain.",
    image: "https://estore-images-abdullah-2026.s3.ap-southeast-2.amazonaws.com/sneakers.jpg"
  },
  {
    id: 4,
    name: "FlexLite Trainer",
    price: 55.00,
    description: "Breathable mesh gym shoes designed for training and flexibility.",
    image: "https://estore-images-abdullah-2026.s3.ap-southeast-2.amazonaws.com/puma.jpg"
  }
];

let cart = [];

// Render products on the page
function loadProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = products.map(p => `
    <div class="col-md-6 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src="${p.image}" class="card-img-top product-img" alt="${p.name}" />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title fw-bold">${p.name}</h5>
          <p class="card-text text-muted small">${p.description}</p>
          <div class="mt-auto">
            <h5 class="text-primary fw-bold">$${p.price.toFixed(2)}</h5>
            <button class="btn btn-dark w-100" onclick="addToCart(${p.id})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// Add item to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

// Remove item from cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

// Update cart modal & counter
function updateCartUI() {
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const checkoutForm = document.getElementById("checkout-form");
  const confirmation = document.getElementById("order-confirmation");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="text-muted text-center">Your cart is empty.</p>`;
    checkoutForm.classList.add("d-none");
  } else {
    confirmation.classList.add("d-none");
    checkoutForm.classList.remove("d-none");
    cartItems.innerHTML = cart.map(item => `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div>
          <strong>${item.name}</strong> (x${item.qty})
          <span class="text-muted"> — $${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `).join("");
  }
}

// Handle simulated checkout
document.getElementById("checkout-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("cust-name").value;
  const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);

  cart = [];
  updateCartUI();
  this.reset();

  const confirmation = document.getElementById("order-confirmation");
  document.getElementById("confirmation-text").textContent =
    `Thank you, ${name}! Your simulated order ${orderId} has been placed successfully.`;
  confirmation.classList.remove("d-none");
});

loadProducts();