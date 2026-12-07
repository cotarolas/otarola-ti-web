/* ==========================================================================
   OTAROLA TI - Carrusel Responsive con Soporte Táctil
   ========================================================================== */
class OtarolaCarousel {
  constructor(rootElement) {
    this.root = rootElement;
    this.track = this.root.querySelector(".carousel-track");
    this.slides = Array.from(this.root.querySelectorAll(".carousel-slide"));
    this.prevBtn = this.root.querySelector(".carousel-prev");
    this.nextBtn = this.root.querySelector(".carousel-next");
    this.dotsContainer = this.root.querySelector(".carousel-dots");
    this.currentIndex = 0;
    this.touchStartX = 0;
    this.touchEndX = 0;
    if (!this.track || this.slides.length === 0) return;
    this.init();
  }
  getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }
  getMaxIndex() { return Math.max(0, this.slides.length - this.getSlidesPerView()); }
  init() {
    this.renderDots();
    this.updatePosition();
    if (this.prevBtn) this.prevBtn.addEventListener("click", () => this.goTo(this.currentIndex - 1));
    if (this.nextBtn) this.nextBtn.addEventListener("click", () => this.goTo(this.currentIndex + 1));
    this.track.addEventListener("touchstart", (e) => { this.touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    this.track.addEventListener("touchend", (e) => {
      this.touchEndX = e.changedTouches[0].screenX;
      const diff = this.touchStartX - this.touchEndX;
      if (Math.abs(diff) > 45) this.goTo(diff > 0 ? this.currentIndex + 1 : this.currentIndex - 1);
    }, { passive: true });
    window.addEventListener("resize", () => {
      this.currentIndex = Math.min(this.currentIndex, this.getMaxIndex());
      this.renderDots();
      this.updatePosition();
    });
  }
  renderDots() {
    if (!this.dotsContainer) return;
    this.dotsContainer.innerHTML = "";
    const totalPages = this.getMaxIndex() + 1;
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (i === this.currentIndex ? " active" : "");
      dot.setAttribute("aria-label", `Ir a diapositiva ${i + 1}`);
      dot.addEventListener("click", () => this.goTo(i));
      this.dotsContainer.appendChild(dot);
    }
  }
  goTo(index) {
    const maxIndex = this.getMaxIndex();
    if (index < 0) this.currentIndex = maxIndex;
    else if (index > maxIndex) this.currentIndex = 0;
    else this.currentIndex = index;
    this.updatePosition();
  }
  updatePosition() {
    const stepPercent = 100 / this.getSlidesPerView();
    this.track.style.transform = `translateX(-${this.currentIndex * stepPercent}%)`;
    if (this.dotsContainer) {
      this.dotsContainer.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === this.currentIndex);
      });
    }
  }
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".js-carousel").forEach(el => new OtarolaCarousel(el));
});
