// script.js (Clean version)
// - Product source: window.products (ควรถูก set จาก Firestore ใน shop.html / product.html)
// - Cart: localStorage
// - User: localStorage.czUser (set โดย auth.js)

// ====================== USER ======================
function getCurrentUser() {
  const raw = localStorage.getItem("czUser");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("อ่าน czUser จาก localStorage ไม่ได้", e);
    return null;
  }
}

// ====================== HEADER / FOOTER ======================
document.addEventListener("DOMContentLoaded", () => {
  // โหลด header
  fetch("header.html")
    .then(res => res.text())
    .then(html => {
      const el = document.getElementById("header");
      if (el) el.innerHTML = html;

      // แจ้งว่า header โหลดแล้ว (ให้ auth.js ผูก event ได้)
      document.dispatchEvent(new Event("headerLoaded"));
      // update cart count หลัง header มา (ไอคอนตะกร้าจะอยู่ใน header)
      updateCartCount();
    })
    .catch(err => console.error("โหลด header.html ไม่สำเร็จ", err));

  // โหลด footer
  fetch("footer.html")
    .then(res => res.text())
    .then(html => {
      const el = document.getElementById("footer");
      if (el) el.innerHTML = html;
    })
    .catch(err => console.error("โหลด footer.html ไม่สำเร็จ", err));
});

// ====================== PRODUCTS (helper) ======================
function getProductsSafe() {
  const list = window.products || [];
  if (!Array.isArray(list)) return [];
  return list;
}

// ====================== CART ======================
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function setCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart || []));
}

function addToCart(p) {
  const cart = getCart();

  let product = p;

  // ถ้าส่งมาเป็น id (number/string) → หาใน window.products
  if (typeof p === "number" || typeof p === "string") {
    const id = Number(p);
    const products = getProductsSafe();

    if (!products.length) {
      alert("ยังโหลดรายการสินค้าไม่เสร็จ กรุณาลองใหม่อีกครั้ง");
      return;
    }

    product = products.find(item => Number(item.id) === id);
    if (!product) {
      alert("ไม่พบสินค้าในระบบ");
      return;
    }
  }

  const exist = cart.find(item => Number(item.id) === Number(product.id));
  if (exist) {
    exist.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  setCart(cart);
  updateCartCount();
  alert("เพิ่มสินค้าในตะกร้าแล้ว!");
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + (item.qty || 0), 0);

  const cartIcon = document.querySelector(".bi-cart");
  if (cartIcon) {
    cartIcon.setAttribute("data-count", count);
  }
}

// ให้ใช้จาก HTML ได้
window.addToCart = addToCart;
window.updateCartCount = updateCartCount;

// ====================== CART PAGE ======================
function loadCartPage() {
  const cartTable = document.getElementById("cart-items");
  if (!cartTable) return;

  const cart = getCart();
  let total = 0;
  cartTable.innerHTML = "";

  cart.forEach((item, index) => {
    total += (item.price || 0) * (item.qty || 0);

    cartTable.innerHTML += `
      <tr>
        <td>${item.name || "-"}</td>
        <td>${item.qty || 0}</td>
        <td>${((item.price || 0) * (item.qty || 0)).toLocaleString()} บาท</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="removeCart(${index})">ลบ</button>
        </td>
      </tr>
    `;
  });

  const totalEl = document.getElementById("total-price");
  if (totalEl) totalEl.innerText = total.toLocaleString();
}

function removeCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
  loadCartPage();
  updateCartCount();
}

window.loadCartPage = loadCartPage;
window.removeCart = removeCart;

// ====================== SEARCH ======================
function goSearch(event) {
  event.preventDefault();

  const input = document.getElementById("search-input");
  if (!input) return false;

  const keyword = input.value.trim();
  if (keyword === "") return false;

  window.location.href = "shop.html?search=" + encodeURIComponent(keyword);
  return false;
}

window.goSearch = goSearch;

// ====================== CHECKOUT ======================
function loadCheckoutPage() {
  const itemsContainer = document.getElementById("checkout-items");
  const totalElement = document.getElementById("checkout-total");
  const submitBtn = document.getElementById("checkout-submit");
  if (!itemsContainer || !totalElement) return;

  const cart = getCart();

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <p class="text-muted">ยังไม่มีสินค้าในตะกร้า</p>
      <a href="shop.html" class="btn btn-warning mt-2">ไปเลือกซื้อสินค้า</a>
    `;
    totalElement.textContent = "0 บาท";
    if (submitBtn) submitBtn.disabled = true;
    return;
  }

  let total = 0;
  let html = '<ul class="list-group">';

  cart.forEach(item => {
    const itemTotal = (item.price || 0) * (item.qty || 0);
    total += itemTotal;

    html += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <div class="fw-semibold">${item.name || "-"}</div>
          <small class="text-muted">จำนวน: ${item.qty || 0} ชิ้น</small>
        </div>
        <span>${itemTotal.toLocaleString()} บาท</span>
      </li>
    `;
  });

  html += "</ul>";
  itemsContainer.innerHTML = html;
  totalElement.textContent = total.toLocaleString() + " บาท";
}

function handleCheckoutSubmit() {
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const addressInput = document.getElementById("customer-address");
  const noteInput = document.getElementById("customer-note");
  if (!nameInput || !phoneInput || !addressInput) return;

  const currentUser = getCurrentUser();
  if (!currentUser) {
    alert("กรุณาเข้าสู่ระบบก่อนทำการสั่งซื้อ");

    const loginIcon = document.getElementById("loginIcon");
    if (loginIcon) loginIcon.click();
    return;
  }

  if (!nameInput.value.trim() || !phoneInput.value.trim() || !addressInput.value.trim()) {
    alert("กรุณากรอกข้อมูลที่มีเครื่องหมาย * ให้ครบ");
    return;
  }

  const cart = getCart();
  if (cart.length === 0) {
    alert("ไม่มีสินค้าในตะกร้า");
    window.location.href = "shop.html";
    return;
  }

  let total = 0;
  cart.forEach(item => total += (item.price || 0) * (item.qty || 0));

  const order = {
    id: "CZ" + Date.now(),
    createdAt: new Date().toISOString(),
    items: cart,
    total,
    customer: {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      address: addressInput.value.trim(),
      note: noteInput?.value.trim() || ""
    },
    user: {
      uid: currentUser.uid,
      email: currentUser.email,
      name: currentUser.displayName || ""
    }
  };

  localStorage.setItem("lastOrder", JSON.stringify(order));
  localStorage.removeItem("cart");
  updateCartCount();

  window.location.href = "order-summary.html";
}

window.loadCheckoutPage = loadCheckoutPage;
window.handleCheckoutSubmit = handleCheckoutSubmit;

// ====================== ORDER SUMMARY ======================
function loadOrderSummaryPage() {
  const page = document.getElementById("order-summary-page");
  if (!page) return;

  const contentBox = document.getElementById("order-summary-content");
  const emptyBox = document.getElementById("order-empty");

  const raw = localStorage.getItem("lastOrder");
  if (!raw) {
    if (contentBox) contentBox.classList.add("d-none");
    if (emptyBox) emptyBox.classList.remove("d-none");
    return;
  }

  let order;
  try {
    order = JSON.parse(raw);
  } catch (e) {
    console.error("อ่าน lastOrder ไม่ได้", e);
    if (contentBox) contentBox.classList.add("d-none");
    if (emptyBox) emptyBox.classList.remove("d-none");
    return;
  }

  if (!order || !order.items || order.items.length === 0) {
    if (contentBox) contentBox.classList.add("d-none");
    if (emptyBox) emptyBox.classList.remove("d-none");
    return;
  }

  const idEl = document.getElementById("order-id");
  const dateEl = document.getElementById("order-date");
  const totalEl = document.getElementById("order-total");

  if (idEl) idEl.textContent = order.id || "-";
  if (dateEl) {
    const d = order.createdAt ? new Date(order.createdAt) : new Date();
    dateEl.textContent = d.toLocaleString("th-TH");
  }
  if (totalEl) totalEl.textContent = Number(order.total || 0).toLocaleString() + " บาท";

  if (order.customer) {
    const c = order.customer;
    const nameEl = document.getElementById("sum-name");
    const phoneEl = document.getElementById("sum-phone");
    const addrEl = document.getElementById("sum-address");
    const noteEl = document.getElementById("sum-note");

    if (nameEl) nameEl.textContent = c.name || "-";
    if (phoneEl) phoneEl.textContent = c.phone || "-";
    if (addrEl) addrEl.textContent = c.address || "-";
    if (noteEl) noteEl.textContent = c.note ? c.note : "-";
  }

  const itemsBody = document.getElementById("order-items");
  if (itemsBody) {
    let html = "";
    order.items.forEach((item, index) => {
      const qty = item.qty || 0;
      const price = item.price || 0;
      const sub = qty * price;

      html += `
        <tr>
          <td>${index + 1}</td>
          <td>${item.name || "-"}</td>
          <td class="text-center">${qty}</td>
          <td class="text-end">${price.toLocaleString()} บาท</td>
          <td class="text-end">${sub.toLocaleString()} บาท</td>
        </tr>
      `;
    });
    itemsBody.innerHTML = html;
  }

  const userEmailEl = document.getElementById("order-user-email");
  if (userEmailEl) {
    userEmailEl.textContent = (order.user && order.user.email) ? order.user.email : "-";
  }

  if (contentBox) contentBox.classList.remove("d-none");
  if (emptyBox) emptyBox.classList.add("d-none");
}

window.loadOrderSummaryPage = loadOrderSummaryPage;

// ====================== PAGE LOGIC ======================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // cart page
  if (document.getElementById("cart-items")) loadCartPage();

  // checkout page
  if (document.getElementById("checkout-form")) {
    const user = getCurrentUser();
    if (!user) {
      alert("กรุณาเข้าสู่ระบบก่อนทำการชำระเงิน");
      window.location.href = "index.html";
      return;
    }

    loadCheckoutPage();

    const submitBtn = document.getElementById("checkout-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        handleCheckoutSubmit();
      });
    }
  }

  // order summary page
  if (document.getElementById("order-summary-page")) {
    loadOrderSummaryPage();
  }
});
