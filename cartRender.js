// โหลดตะกร้าจาก localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// เซฟข้อมูลกลับ
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// โหลดตะกร้าลงหน้าเว็บ
function loadCart() {
    const cart = getCart();
    const tbody = document.getElementById("cart-items");
    const totalBox = document.getElementById("total-price");

    tbody.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        tbody.innerHTML += `
            <tr>
                <td>
                    <strong>${item.name}</strong><br>
                    <small class="text-muted">${item.price} บาท/ชิ้น</small>
                </td>

                <td>
                    <div class="d-flex justify-content-center align-items-center">
                        <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, -1)">−</button>
                        <span class="mx-3">${item.qty}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, 1)">+</button>
                    </div>
                </td>

                <td>${item.price * item.qty} บาท</td>

                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    totalBox.innerText = total;
}

// เปลี่ยนจำนวนสินค้า (+1 หรือ -1)
window.changeQty = function (index, amount) {
    const cart = getCart();

    cart[index].qty += amount;

    if (cart[index].qty < 1) cart[index].qty = 1;

    saveCart(cart);
    loadCart();
    updateCartCount();
};

// ลบสินค้า
window.removeItem = function (index) {
    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    loadCart();
    updateCartCount();
};

// โหลดตะกร้าตอนหน้าโหลดเสร็จ
document.addEventListener("DOMContentLoaded", loadCart);
