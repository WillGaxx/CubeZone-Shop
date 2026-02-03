document.addEventListener("click", function (e) {
  // ถ้าคลิกที่ element ที่มี class .password-toggle
  if (e.target.closest(".password-toggle")) {
    const toggle = e.target.closest(".password-toggle");
    
    // หา input ก่อนหน้า (ภายใน input-group เดียวกัน)
    const input = toggle.parentElement.querySelector("[data-password]");
    const icon = toggle.querySelector("i");

    if (input.type === "password") {
      input.type = "text";
      icon.classList.replace("bi-eye", "bi-eye-slash");
    } else {
      input.type = "password";
      icon.classList.replace("bi-eye-slash", "bi-eye");
    }
  }
});