/* ==========================================================================
   OTAROLA TI - Configuración Central y Scripts Globales
   ========================================================================== */

const OTAROLA_CONFIG = {
  nombreComercial: "OTAROLA TI",
  eslogan: "Soluciones tecnológicas para conectar, proteger y avanzar",
  whatsappNumero: "50688888888", // Reemplazar con número real de WhatsApp Costa Rica (506 + 8 dígitos)
  telefonoVisible: "+506 8888-8888",
  correoComercial: "contacto@otarolati.cr",
  ubicacionCobertura: "Puntarenas y cobertura en Costa Rica"
};

function buildWhatsAppUrl(customMessage) {
  const msg = customMessage || `Hola ${OTAROLA_CONFIG.nombreComercial}, me gustaría solicitar información o una cotización.`;
  return `https://wa.me/${OTAROLA_CONFIG.whatsappNumero}?text=${encodeURIComponent(msg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  document.querySelectorAll("[data-whatsapp-msg]").forEach(el => {
    const customMsg = el.getAttribute("data-whatsapp-msg");
    el.setAttribute("href", buildWhatsAppUrl(customMsg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 360) backToTopBtn.classList.add("visible");
      else backToTopBtn.classList.remove("visible");
    }, { passive: true });
    backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in-view"));
  }

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetGroup = btn.getAttribute("data-target");
      const filterValue = btn.getAttribute("data-filter");
      document.querySelectorAll(`.filter-btn[data-target="${targetGroup}"]`).forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(`.${targetGroup}`).forEach(item => {
        const itemCat = item.getAttribute("data-category");
        item.style.display = (filterValue === "all" || itemCat === filterValue) ? "" : "none";
      });
    });
  });

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxClose = document.getElementById("lightboxClose");
  if (lightboxModal && lightboxImg) {
    document.querySelectorAll(".gallery-item").forEach(card => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        lightboxImg.src = img ? img.src : "";
        lightboxImg.alt = img ? img.alt : "";
        if (lightboxTitle) lightboxTitle.textContent = card.getAttribute("data-title") || "";
        if (lightboxCat) lightboxCat.textContent = card.getAttribute("data-cat-label") || "";
        lightboxModal.classList.add("open");
      });
    });
    const closeModal = () => lightboxModal.classList.remove("open");
    if (lightboxClose) lightboxClose.addEventListener("click", closeModal);
    lightboxModal.addEventListener("click", (e) => { if (e.target === lightboxModal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lightboxModal.classList.contains("open")) closeModal(); });
  }
});
