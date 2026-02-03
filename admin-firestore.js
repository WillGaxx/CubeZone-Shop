// admin-firestore.js (type="module")
import { db, auth } from "./firebase-init.js";
import {
  collection, getDocs, setDoc, updateDoc, deleteDoc, doc, query, orderBy
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const PRODUCTS_COL = "products";
const ADMIN_EMAILS = ["guide4262@gmail.com"];

let productList = [];          // [{docId, ...data}]
let editingDocId = null;
let formReady = false;

// helper: slug
function makeSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9ก-๙\s-]/gi, "")
    .replace(/\s+/g, "-");
}

// ---------- Firestore load ----------
async function loadProductsFromFirestore() {
  const q = query(collection(db, PRODUCTS_COL), orderBy("id", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ docId: d.id, ...d.data() }));
}

async function refreshTable() {
  productList = await loadProductsFromFirestore();
  renderTable();
}

// ---------- render ตาราง ----------
function renderTable() {
  const tbody = document.getElementById("product-table-body");
  if (!tbody) return;

  if (!productList.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center text-muted py-3">
          ยังไม่มีสินค้าในระบบ
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = productList.map(p => `
    <tr>
      <td>${p.id ?? "-"}</td>
      <td>${p.image ? `<img src="${p.image}" class="img-fluid rounded" style="max-width:50px;">` : "-"}</td>
      <td>
        <div class="fw-semibold">${p.name || "-"}</div>
        <div class="small text-muted">
          ${p.brand || ""}${p.category ? ` • ${p.category}` : ""}
        </div>
      </td>
      <td>${Number(p.price || 0).toLocaleString()} ฿</td>
      <td>${p.category || "-"}</td>
      <td>${p.brand || "-"}</td>
      <td>${p.stock ?? "-"}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-outline-primary me-1" onclick="editProduct('${p.docId}')">แก้ไข</button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct('${p.docId}', ${p.id ?? 0})">ลบ</button>
      </td>
    </tr>
  `).join("");
}

// ---------- เติมฟอร์ม ----------
function fillForm(product) {
  document.getElementById("form-title").textContent = `แก้ไขสินค้า ID: ${product.id ?? "-"}`;
  document.getElementById("pId").value = product.id ?? "";
  document.getElementById("pName").value = product.name || "";
  document.getElementById("pSlug").value = product.slug || "";
  document.getElementById("pPrice").value = product.price ?? "";
  document.getElementById("pOldPrice").value = product.oldPrice ?? "";
  document.getElementById("pBrand").value = product.brand || "";
  document.getElementById("pCategory").value = product.category || "3x3";
  document.getElementById("pSize").value = product.size || "";
  document.getElementById("pStock").value = product.stock ?? 0;
  document.getElementById("pImage").value = product.image || "";
  document.getElementById("pShort").value = product.shortDescription || "";
  document.getElementById("pDesc").value = (product.description || "").toString().trim();
  document.getElementById("pFeatured").checked = !!product.isFeatured;
}

function clearForm() {
  editingDocId = null;
  const form = document.getElementById("product-form");
  if (form) form.reset();
  document.getElementById("pId").value = "";
  document.getElementById("form-title").textContent = "เพิ่มสินค้าใหม่";
}

// ---------- ปุ่มในตาราง (global) ----------
window.editProduct = function(docId) {
  const found = productList.find(p => p.docId === docId);
  if (!found) return;
  editingDocId = docId;
  fillForm(found);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.deleteProduct = async function(docId, idNum) {
  if (!confirm(`ต้องการลบสินค้า ID ${idNum} จริงหรือไม่?`)) return;
  await deleteDoc(doc(db, PRODUCTS_COL, docId));
  if (editingDocId === docId) clearForm();
  await refreshTable();
};

// ---------- submit ฟอร์ม เพิ่ม/แก้ ----------
function setupForm() {
  if (formReady) return; // กันผูก event ซ้ำ
  formReady = true;

  const form = document.getElementById("product-form");
  const btnClear = document.getElementById("btnClearForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const idHidden = document.getElementById("pId").value;
    const name = document.getElementById("pName").value.trim();
    const slugInput = document.getElementById("pSlug").value.trim();
    const price = Number(document.getElementById("pPrice").value || 0);

    const oldPriceRaw = document.getElementById("pOldPrice").value;
    const oldPrice = oldPriceRaw ? Number(oldPriceRaw) : null;

    const brand = document.getElementById("pBrand").value.trim();
    const category = document.getElementById("pCategory").value;
    const size = document.getElementById("pSize").value.trim();
    const stock = Number(document.getElementById("pStock").value || 0);
    const image = document.getElementById("pImage").value.trim();
    const shortDescription = document.getElementById("pShort").value.trim();
    const description = document.getElementById("pDesc").value.trim();
    const isFeatured = document.getElementById("pFeatured").checked;

    if (!name || !price) {
      alert("กรุณากรอก 'ชื่อสินค้า' และ 'ราคา'");
      return;
    }

    const slug = slugInput || makeSlug(name);

    const payload = {
      name,
      slug,
      price,
      oldPrice,
      brand,
      category,
      size,
      stock,
      image,
      images: image ? [image] : [],
      shortDescription,
      description,
      tags: [],
      isFeatured
    };

    // ----- แก้ไข -----
    if (editingDocId) {
      const existing = productList.find(p => p.docId === editingDocId);
      payload.id = existing?.id ?? Number(idHidden) ?? 0;

      await updateDoc(doc(db, PRODUCTS_COL, editingDocId), payload);
      alert("บันทึกการแก้ไขสินค้าเรียบร้อย");
      clearForm();
      await refreshTable();
      return;
    }

    // ----- เพิ่มใหม่ -----
    const maxId = productList.reduce((m, p) => Math.max(m, Number(p.id || 0)), 0);
    payload.id = maxId + 1;

    // ✅ ใช้ docId แบบ p-<id> เพื่อให้ product.html?id=... ใช้ได้เสมอ
    await setDoc(doc(db, PRODUCTS_COL, `p-${payload.id}`), payload);

    alert("เพิ่มสินค้าใหม่เรียบร้อย");
    clearForm();
    await refreshTable();
  });

  if (btnClear) btnClear.addEventListener("click", clearForm);
}

// ---------- ป้องกันหน้า Admin ----------
function protectAdminPage() {
  const alertBox = document.getElementById("admin-alert");

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      if (alertBox) {
        alertBox.classList.replace("alert-warning", "alert-danger");
        alertBox.textContent = "กรุณาเข้าสู่ระบบก่อนเข้าหน้า Admin";
      }
      alert("กรุณาเข้าสู่ระบบก่อนเข้าหน้า Admin");
      window.location.href = "index.html";
      return;
    }

    if (!ADMIN_EMAILS.includes(user.email)) {
      if (alertBox) {
        alertBox.classList.replace("alert-warning", "alert-danger");
        alertBox.textContent = "บัญชีนี้ไม่มีสิทธิ์เข้าหน้า Admin";
      }
      alert("บัญชีนี้ไม่มีสิทธิ์เข้าหน้า Admin");
      window.location.href = "index.html";
      return;
    }

    if (alertBox) {
      alertBox.classList.replace("alert-warning", "alert-success");
      alertBox.textContent = `เข้าสู่ระบบแล้ว: ${user.email}`;
    }

    setupForm();
    await refreshTable();
  });
}

// ---------- start ----------
document.addEventListener("DOMContentLoaded", () => {
  protectAdminPage();
});
