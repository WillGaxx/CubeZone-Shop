// auth.js (ใช้ร่วมกับ firebase-init.js)
import { auth } from "./firebase-init.js";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// ⭐ รายชื่ออีเมลที่เป็น Admin
const ADMIN_EMAILS = ["guide4262@gmail.com"];

// ---------- ฟังก์ชันหลัก ----------
function setupAuthUI() {
  // Input / ปุ่ม ใน modal ต่าง ๆ
  const loginEmailInput       = document.getElementById("loginEmail");
  const loginPasswordInput    = document.getElementById("loginPassword");
  const loginBtn              = document.getElementById("loginBtn");
  const loginMessage          = document.getElementById("loginMessage");

  const registerNameInput     = document.getElementById("registerUsername");
  const registerEmailInput    = document.getElementById("registerEmail");
  const registerPasswordInput = document.getElementById("registerPassword");
  const registerConfirmInput  = document.getElementById("registerPassword2");
  const registerBtn           = document.getElementById("registerBtn");
  const registerMessage       = document.getElementById("registerMessage");

  // Navbar
  const userInfo  = document.getElementById("user-info");
  const logoutBtn = document.getElementById("logoutBtn");
  const loginIcon = document.getElementById("loginIcon");
  const adminMenu = document.getElementById("adminMenu");

  // ---------- Signup ----------
  if (registerBtn) {
    registerBtn.addEventListener("click", async () => {
      const name     = registerNameInput?.value.trim() || "";
      const email    = registerEmailInput?.value.trim() || "";
      const password = registerPasswordInput?.value || "";
      const confirm  = registerConfirmInput?.value || "";

      if (registerMessage) {
        registerMessage.classList.add("d-none");
        registerMessage.textContent = "";
      }

      if (!name || !email || !password) {
        if (registerMessage) {
          registerMessage.textContent = "กรุณากรอกข้อมูลให้ครบ";
          registerMessage.classList.remove("d-none");
        } else alert("กรุณากรอกข้อมูลให้ครบ");
        return;
      }
      if (password !== confirm) {
        if (registerMessage) {
          registerMessage.textContent = "รหัสผ่านไม่ตรงกัน";
          registerMessage.classList.remove("d-none");
        } else alert("รหัสผ่านไม่ตรงกัน");
        return;
      }

      try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name });

        alert("สมัครสมาชิกสำเร็จ 🎉");

        const registerModalEl = document.getElementById("registerModal");
        if (registerModalEl && window.bootstrap) {
          const bsRegister = bootstrap.Modal.getInstance(registerModalEl);
          bsRegister?.hide();
        }
      } catch (err) {
        console.error(err);
        if (registerMessage) {
          registerMessage.textContent = err.message;
          registerMessage.classList.remove("d-none");
        } else alert("สมัครสมาชิกไม่สำเร็จ: " + err.message);
      }
    });
  }

  // ---------- Login ----------
  if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
      const email    = loginEmailInput?.value.trim() || "";
      const password = loginPasswordInput?.value || "";

      if (loginMessage) {
        loginMessage.classList.add("d-none");
        loginMessage.textContent = "";
      }

      if (!email || !password) {
        if (loginMessage) {
          loginMessage.textContent = "กรุณากรอกอีเมลและรหัสผ่าน";
          loginMessage.classList.remove("d-none");
        } else alert("กรุณากรอกอีเมลและรหัสผ่าน");
        return;
      }

      try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("เข้าสู่ระบบสำเร็จ ✅");

        const loginModalEl = document.getElementById("loginModal");
        if (loginModalEl && window.bootstrap) {
          const bsLogin = bootstrap.Modal.getInstance(loginModalEl);
          bsLogin?.hide();
        }
      } catch (err) {
        console.error(err);
        if (loginMessage) {
          loginMessage.textContent = err.message;
          loginMessage.classList.remove("d-none");
        } else alert("เข้าสู่ระบบไม่สำเร็จ: " + err.message);
      }
    });
  }

  // ---------- Logout ----------
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await signOut(auth);
        alert("ออกจากระบบแล้ว");
      } catch (err) {
        console.error(err);
        alert("ออกจากระบบไม่สำเร็จ: " + err.message);
      }
    });
  }

  // ---------- เช็คสถานะ user ทุกครั้ง ----------
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const czUser = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || ""
      };
      localStorage.setItem("czUser", JSON.stringify(czUser));

      if (userInfo) userInfo.textContent = user.displayName || user.email || "";
      if (logoutBtn) logoutBtn.classList.remove("d-none");
      if (loginIcon) loginIcon.classList.add("d-none");

      if (adminMenu) {
        if (user.email && ADMIN_EMAILS.includes(user.email)) adminMenu.classList.remove("d-none");
        else adminMenu.classList.add("d-none");
      }
    } else {
      localStorage.removeItem("czUser");
      if (userInfo) userInfo.textContent = "";
      if (logoutBtn) logoutBtn.classList.add("d-none");
      if (loginIcon) loginIcon.classList.remove("d-none");
      if (adminMenu) adminMenu.classList.add("d-none");
    }
  });
}

// ให้รันหลังจาก header.html ถูกโหลดเข้ามาใน #header แล้ว
document.addEventListener("headerLoaded", () => setupAuthUI());

// กันกรณีบางหน้า embed header ตรง ๆ (ไม่ผ่าน fetch)
if (document.getElementById("loginModal")) setupAuthUI();
