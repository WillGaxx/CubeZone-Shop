import { products } from "./products.js";

document.addEventListener("DOMContentLoaded", () => {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="col-12 col-sm-6 col-md-3">
            <div class="card product-card shadow-sm text-center h-100">

                <img src="${product.img}" class="card-img-top p-2" style="height: 180px; object-fit: contain;">

                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${product.name}</h6>
                    <p class="text-muted mb-2">${product.price} บาท</p>

                    <a href="product.html?id=${product.id}" 
                       class="btn btn-outline-danger mb-2">
                       สั่งซื้อ
                    </a>

                    <button class="btn btn-outline-success mt-auto"
                        onclick='addToCart(${JSON.stringify(product)})'>
                        เพิ่มลงตะกร้า
                    </button>
                </div>

            </div>
        </div>
    `).join("");
});
