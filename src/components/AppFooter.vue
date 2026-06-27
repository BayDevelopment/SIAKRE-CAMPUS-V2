<template>
  <footer id="kontak" class="footer-section">
    <div class="container">
      <div class="footer-card">
        <div class="row align-items-center gy-4">
          <div class="col-lg-5">
            <div class="d-flex align-items-center gap-3 mb-3">
              <div class="footer-icon">
                <i class="bi bi-mortarboard-fill"></i>
              </div>

              <div>
                <h5 class="fw-bold mb-0">SIM Akreditasi</h5>
                <small>Smart Campus Platform</small>
              </div>
            </div>

            <p class="mb-0 footer-text">
              Sistem Informasi Akreditasi Universitas Al-Khairiyah untuk pengelolaan dokumen
              akreditasi yang lebih cepat, aman, dan terstruktur.
            </p>
          </div>

          <div class="col-lg-4">
            <h6 class="fw-bold mb-3">Navigasi</h6>

            <div class="footer-links">
              <RouterLink to="/">Home</RouterLink>
              <a href="#fitur">Fitur</a>
              <a href="#manfaat">Manfaat</a>
              <a href="#kontak">Kontak</a>
            </div>
          </div>

          <div class="col-lg-3">
            <h6 class="fw-bold mb-3">Website Resmi</h6>

            <a
              href="https://sidik.unival-cilegon.ac.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="website-box"
            >
              <i class="bi bi-globe2"></i>
              <span>sidik.unival-cilegon.ac.id</span>
            </a>
          </div>
        </div>

        <hr class="my-4" />

        <div class="d-flex flex-column flex-md-row justify-content-between gap-2 small">
          <span>© 2026 Universitas Al-Khairiyah. All rights reserved.</span>
          <span class="fw-semibold">Aman • Cepat • Terintegrasi</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-section {
  padding: 60px 0 32px;
  background: #f8fbff;
}

.footer-card {
  padding: 2rem;
  border-radius: 30px;
  color: white;
  background:
    radial-gradient(circle at top left, rgba(14, 165, 233, 0.45), transparent 35%),
    linear-gradient(135deg, #0f172a, #1d4ed8);
  box-shadow: 0 26px 70px rgba(30, 64, 175, 0.24);
}

.footer-icon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.14);
  display: grid;
  place-items: center;
  font-size: 1.4rem;
}

.footer-card small,
.footer-text,
.footer-card span {
  color: rgba(255, 255, 255, 0.76);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.82);
  text-decoration: none;
  font-weight: 600;
}

.footer-links a:hover {
  color: white;
}

.website-box {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  border-radius: 999px;
  color: white;
  text-decoration: none;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.website-box:hover {
  background: rgba(255, 255, 255, 0.2);
}

hr {
  border-color: rgba(255, 255, 255, 0.18);
  opacity: 1;
}
</style>
