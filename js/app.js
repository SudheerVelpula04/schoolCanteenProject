const products = [
  {id:1,name:"Veg Sandwich",category:"Snacks",price:30,desc:"A tasty school-break favourite",tag:"Popular",image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Samosa",category:"Snacks",price:15,desc:"Crispy and delicious",tag:"Bestseller",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Veg Puff",category:"Snacks",price:20,desc:"Flaky pastry snack",tag:"Fresh",image:"https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Banana",category:"Snacks",price:10,desc:"A simple fruit snack",tag:"Healthy",image:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Fruit Juice",category:"Drinks",price:25,desc:"Refreshing fruit drink",tag:"Chilled",image:"https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Water Bottle",category:"Drinks",price:10,desc:"Packaged drinking water",tag:"Essential",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Pencil Set",category:"Stationery",price:20,desc:"Pencils for everyday writing",tag:"School pick",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Notebook",category:"Stationery",price:40,desc:"Ruled notebook",tag:"Popular",image:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80"},
  {id:9,name:"Colour Pencils",category:"Stationery",price:50,desc:"Bright colours for creativity",tag:"Creative",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80"},
  {id:10,name:"Eraser & Sharpener",category:"Stationery",price:10,desc:"Small classroom essentials",tag:"Value pack",image:"https://images.unsplash.com/photo-1455390582262-044c23d7b4e2?auto=format&fit=crop&w=700&q=80"},
  {id:11,name:"Geometry Box",category:"Stationery",price:65,desc:"Tools for maths class",tag:"Useful",image:"https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=700&q=80"},
  {id:12,name:"Milk",category:"Drinks",price:20,desc:"A simple drink option",tag:"Classic",image:"https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80"}
];

// Replace the sample products, prices and photos with items actually sold by your school.
const CART_KEY = "sjhc_cart_v1";
const ORDERS_KEY = "sjhc_orders_v1";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const scrim = document.getElementById("scrim");
const checkoutModal = document.getElementById("checkoutModal");
const successModal = document.getElementById("successModal");
const ordersModal = document.getElementById("ordersModal");

function money(value) { return "₹" + value; }
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function cartQuantity() { return cart.reduce((sum, item) => sum + item.qty, 0); }
function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search))
  );
  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400/eaf3eb/155e4b?text=Product+Photo'">
        <span class="tag">${p.tag}</span>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="product-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">＋ Add</button></div>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").hidden = filtered.length > 0;
}

function addToCart(id) {
  const found = cart.find(item => item.id === id);
  if (found) found.qty += 1;
  else cart.push({id, qty:1});
  saveCart(); renderCart();
  const button = document.querySelector(`[data-add="${id}"]`);
  if (button) { button.textContent = "Added ✓"; setTimeout(() => button.textContent = "＋ Add", 700); }
}

function changeQty(id, amount) {
  const item = cart.find(row => row.id === id);
  if (!item) return;
  item.qty += amount;
  cart = cart.filter(row => row.qty > 0);
  saveCart(); renderCart();
}

function renderCart() {
  cartCount.textContent = cartQuantity();
  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = '<div class="no-orders">Your cart is empty.<br>Add a snack or stationery item to begin.</div>';
  } else {
    container.innerHTML = cart.map(item => {
      const p = products.find(product => product.id === item.id);
      if (!p) return "";
      return `<div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div><strong>${p.name}</strong><small>${money(p.price)} each</small>
          <div class="qty-controls"><button data-qty="${p.id}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1">＋</button></div>
        </div><span class="cart-price">${money(p.price * item.qty)}</span>
      </div>`;
    }).join("");
  }
  document.getElementById("cartTotal").textContent = money(cartTotal());
  document.getElementById("checkoutTotal").textContent = money(cartTotal());
  document.getElementById("checkoutButton").disabled = cart.length === 0;
}

function openCart() {
  cartPanel.classList.add("open"); scrim.classList.add("show");
}
function closeCart() {
  cartPanel.classList.remove("open"); scrim.classList.remove("show");
}
function showModal(modal) { modal.classList.add("show"); }
function hideModal(modal) { modal.classList.remove("show"); }

function placeOrder(event) {
  event.preventDefault();
  if (!cart.length) return;
  const form = new FormData(event.currentTarget);
  const order = {
    number: "SJ" + Date.now().toString().slice(-7),
    student: form.get("student").trim(),
    className: form.get("className").trim(),
    section: form.get("section").trim(),
    pickup: form.get("pickup"),
    items: cart.map(item => {
      const p = products.find(product => product.id === item.id);
      return {name:p.name, price:p.price, qty:item.qty};
    }),
    total: cartTotal(),
    createdAt: new Date().toLocaleString()
  };
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  cart = [];
  saveCart(); renderCart();
  event.currentTarget.reset();
  hideModal(checkoutModal);
  closeCart();
  document.getElementById("successMessage").textContent =
    `Order ${order.number} for ${order.student} has been saved on this device. Please pay and collect it at the canteen.`;
  showModal(successModal);
}

function renderOrders() {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  const list = document.getElementById("ordersList");
  if (!orders.length) {
    list.innerHTML = '<div class="no-orders">No saved orders on this device yet.</div>';
    return;
  }
  list.innerHTML = orders.map(order => `
    <article class="order-card">
      <strong>${order.number} · ${order.student} (${order.className}-${order.section})</strong>
      <p>${order.items.map(item => `${item.name} × ${item.qty}`).join(", ")}<br>
      Pickup: ${order.pickup} · ${order.createdAt}</p>
      <b>Total: ${money(order.total)}</b>
    </article>`).join("");
}

document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll("#categoryTabs button").forEach(btn => btn.classList.toggle("active", btn === button));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", renderProducts);
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-qty]");
  if (button) changeQty(Number(button.dataset.qty), Number(button.dataset.change));
});
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart(); showModal(checkoutModal);
});
document.getElementById("checkoutForm").addEventListener("submit", placeOrder);
document.getElementById("doneButton").addEventListener("click", () => hideModal(successModal));
document.getElementById("ordersButton").addEventListener("click", () => { renderOrders(); showModal(ordersModal); });
document.getElementById("clearOrders").addEventListener("click", () => {
  if (confirm("Delete all saved orders from this browser?")) {
    localStorage.removeItem(ORDERS_KEY); renderOrders();
  }
});
scrim.addEventListener("click", closeCart);
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => {
  hideModal(button.closest(".modal")); closeCart();
}));
document.querySelectorAll(".modal").forEach(modal => modal.addEventListener("click", event => {
  if (event.target === modal) hideModal(modal);
}));

renderProducts();
renderCart();
