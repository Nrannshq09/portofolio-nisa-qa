// Show full image modal
function showFullImage(imageSrc) {
  const modal = document.getElementById("fullImageModal");
  const fullImage = document.getElementById("fullImage");
  const imageCaption = document.getElementById("imageCaption");

  if (!modal || !fullImage) return;
  fullImage.src = imageSrc;
  const imageName = imageSrc.split("/").pop().split(".")[0];
  const captions = {
    kelas: "Tangkapan Layar GitHub Issues",
    test: "Dokumentasi Kasus Uji",
    fitur: "Hasil Pengujian Fitur",
    bug1: "Bug Validasi Jadwal",
    bug2: "Bug Pengiriman Kehadiran",
  };

  imageCaption.textContent = captions[imageName] || "Bukti Tangkapan Layar Bug";

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

// Close modal
function closeFullImage() {
  const modal = document.getElementById("fullImageModal");
  if (!modal) return;

  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "auto";
}

// Download image
function downloadImage() {
  const img = document.getElementById("fullImage");
  if (!img || !img.src) return;

  const link = document.createElement("a");
  link.href = img.src;
  link.download = img.src.split("/").pop();
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/* ================================
   Event Delegation (FIXED)
================================= */

// Handle click events (works for dynamic content)
document.addEventListener("click", function (e) {
  // Close button
  if (e.target.closest("#closeFullImage")) {
    closeFullImage();
  }

  // Click outside image (overlay)
  if (e.target.id === "fullImageModal") {
    closeFullImage();
  }
});

// Escape key support
document.addEventListener("keydown", function (e) {
  const modal = document.getElementById("fullImageModal");
  if (modal && !modal.classList.contains("hidden") && e.key === "Escape") {
    closeFullImage();
  }
});

// ===== Mobile Menu Toggle =====
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuButton.addEventListener("click", function (e) {
  e.stopPropagation();
  mobileMenu.classList.toggle("hidden");

  const icon = mobileMenuButton.querySelector("i");
  if (mobileMenu.classList.contains("hidden")) {
    icon.className = "fas fa-bars text-xl";
  } else {
    icon.className = "fas fa-times text-xl";
  }
});

// klik luar navbar → close
document.addEventListener("click", function (event) {
  if (!event.target.closest("nav")) {
    mobileMenu.classList.add("hidden");
    const icon = mobileMenuButton.querySelector("i");
    if (icon) icon.className = "fas fa-bars text-xl";
  }
});

// klik luar navbar → close
document.addEventListener("click", function (event) {
  if (!event.target.closest("nav")) {
    mobileMenu.classList.add("hidden");
    const icon = mobileMenuButton.querySelector("i");
    if (icon) icon.className = "fas fa-bars text-xl";
  }
});
