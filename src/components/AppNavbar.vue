<template>
  <nav class="navbar navbar-expand-lg bg-white navbar-custom sticky-top">
    <div class="container">
      <RouterLink class="navbar-brand d-flex align-items-center gap-2" to="/">
        <div class="brand-icon">
          <i class="bi bi-mortarboard-fill"></i>
        </div>

        <div class="lh-sm">
          <span class="d-block fw-bold text-dark">SIM Akreditasi</span>
          <small class="text-muted brand-subtitle">Smart Campus</small>
        </div>
      </RouterLink>

      <button
        class="navbar-toggler border-0 shadow-none"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarMenu"
        aria-controls="navbarMenu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="navbarMenu" class="collapse navbar-collapse">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">Home</RouterLink>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#fitur">Fitur</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#manfaat">Manfaat</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#kontak">Kontak</a>
          </li>
        </ul>

        <div class="d-flex">
          <a
            href="/auth/login"
            rel="noopener noreferrer"
            class="btn btn-primary rounded-pill px-4 fw-semibold"
          >
            <i class="bi bi-box-arrow-in-right me-1"></i>
            Masuk Admin
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-custom {
  min-height: 76px;
  border-bottom: 1px solid rgba(13, 110, 253, 0.08);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}

.brand-icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: white;
  display: grid;
  place-items: center;
  box-shadow: 0 12px 25px rgba(37, 99, 235, 0.25);
}

.brand-subtitle {
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav-link {
  font-weight: 600;
  color: #475569;
  border-radius: 999px;
  padding: 0.5rem 0.9rem !important;
}

.nav-link:hover,
.router-link-active {
  color: #2563eb;
}
</style>
