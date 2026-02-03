import { products } from "./products.js";

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  const list = (window.getAllProducts ? window.getAllProducts() : (window.products || []));
  const product = list.find(p => p.id === id);

  const box = document.getElementById("product-detail");
  const recommendBox = document.getElementById("recommend-box");

  if (!product) {
    box.innerHTML = `<h5 class="text-center text-muted">ไม่พบสินค้า</h5>`;
    return;
  }

  box.innerHTML = `
    <div class="col-md-5 text-center">
      <img src="${product.image}" class="img-fluid rounded mb-3" alt="${product.name}">
    </div>
    <div class="col-md-7">
      <h3>${product.name}</h3>
      <p class="text-muted mb-1">${product.brand} • ${product.category}</p>
      <p class="h4 text-danger mb-3">${product.price.toLocaleString()} บาท 
        ${product.oldPrice ? `<span class="text-muted text-decoration-line-through fs-6 ms-2">${product.oldPrice.toLocaleString()} บาท</span>` : ""}
      </p>
      <p>${product.shortDescription || ""}</p>

      <ul class="list-unstyled mb-3">
        ${product.size ? `<li><strong>ขนาด:</strong> ${product.size}</li>` : ""}
        ${product.difficulty ? `<li><strong>ระดับความยาก:</strong> ${product.difficulty}</li>` : ""}
        ${product.stock !== undefined ? `<li><strong>สต็อก:</strong> ${product.stock} ชิ้น</li>` : ""}
      </ul>

      <button class="btn btn-success me-2" onclick="addToCart(${product.id})">
        เพิ่มลงตะกร้า
      </button>
      <a href="shop.html" class="btn btn-outline-secondary">กลับไปหน้าสินค้า</a>
    </div>
  `;

  // สินค้าแนะนำอื่น ๆ
  const rec = list.filter(p => p.id !== product.id).slice(0, 4);
  recommendBox.innerHTML = "";
  rec.forEach(item => {
    recommendBox.innerHTML += `
      <div class="col-12 col-sm-6 col-md-3">
        <div class="card product-card text-center shadow-sm">
          <img src="${item.image}" class="card-img-top" alt="${item.name}">
          <div class="card-body">
            <h6 class="card-title">${item.name}</h6>
            <p class="card-text text-muted">${item.price} บาท</p>
            <a href="product.html?id=${item.id}" class="btn btn-outline-danger mb-2">ดูสินค้า</a>
            <button onclick="addToCart(${item.id})" class="btn btn-outline-success">เพิ่มลงตะกร้า</button>
          </div>
        </div>
      </div>
    `;
  });
});
