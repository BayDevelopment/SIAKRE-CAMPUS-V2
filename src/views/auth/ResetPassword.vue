<script setup></script>

<template>
  <main class="reset-section">
    <div class="container">
      <div class="row align-items-center justify-content-center g-5">
        <!-- LEFT CONTENT -->
        <div class="col-lg-6 d-none d-lg-block">
          <div class="reset-hero">
            <span class="section-label mb-4">
              <i class="bi bi-shield-lock me-2"></i>
              Reset Password
            </span>

            <h1 class="reset-title">
              Buat Password
              <span>Baru</span>
            </h1>

            <p class="reset-text mt-4">
              Gunakan password baru yang kuat agar akun kamu tetap aman dan tidak mudah diakses oleh
              orang lain.
            </p>

            <div class="row g-3 mt-4">
              <div class="col-6">
                <div class="mini-stat">
                  <i class="bi bi-lock-fill"></i>
                  <strong>Aman</strong>
                  <span>Password baru terenkripsi</span>
                </div>
              </div>

              <div class="col-6">
                <div class="mini-stat">
                  <i class="bi bi-check2-circle"></i>
                  <strong>Validasi</strong>
                  <span>Konfirmasi password baru</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- RESET CARD -->
        <div class="col-12 col-md-8 col-lg-5">
          <div class="reset-card">
            <div class="reset-card-header text-center">
              <div class="reset-icon mx-auto mb-3">
                <i class="bi bi-key-fill"></i>
              </div>

              <h2>Ganti Password</h2>
              <p>Masukkan password baru untuk akun kamu</p>
            </div>

            <form class="mt-4">
              <div class="mb-3">
                <label class="form-label">Password Baru</label>

                <div class="input-group custom-input">
                  <span class="input-group-text">
                    <i class="bi bi-lock"></i>
                  </span>
                  <input
                    type="password"
                    class="form-control"
                    placeholder="Masukkan password baru"
                  />
                </div>
              </div>

              <div class="mb-4">
                <label class="form-label">Konfirmasi Password</label>

                <div class="input-group custom-input">
                  <span class="input-group-text">
                    <i class="bi bi-shield-check"></i>
                  </span>
                  <input type="password" class="form-control" placeholder="Ulangi password baru" />
                </div>
              </div>

              <button type="submit" class="btn-reset w-100">
                Simpan Password Baru
                <i class="bi bi-arrow-right ms-2"></i>
              </button>

              <div class="back-login mt-4 text-center">
                <RouterLink to="/auth/login">
                  <i class="bi bi-arrow-left me-1"></i>
                  Kembali ke Login
                </RouterLink>
              </div>
            </form>

            <div class="reset-footer">
              <span>© 2026 Sistem Informasi Akreditasi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.reset-section {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 70px 0;
  background:
    radial-gradient(circle at top left, rgba(37, 99, 235, 0.18), transparent 34%),
    radial-gradient(circle at bottom right, rgba(14, 165, 233, 0.16), transparent 34%),
    linear-gradient(135deg, #f8fbff 0%, #eef6ff 100%);
}

.reset-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px);
  background-size: 32px 32px;
  opacity: 0.75;
}

.reset-section .container {
  position: relative;
  z-index: 1;
}

.section-label {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-weight: 800;
  font-size: 0.86rem;
  border: 1px solid rgba(37, 99, 235, 0.12);
}

.reset-title {
  font-size: clamp(2.4rem, 5vw, 4.4rem);
  font-weight: 900;
  line-height: 1.05;
  color: #0f172a;
  letter-spacing: -0.06em;
}

.reset-title span {
  display: block;
  color: #2563eb;
}

.reset-text {
  max-width: 560px;
  font-size: 1.08rem;
  color: #64748b;
  line-height: 1.8;
}

.mini-stat {
  height: 100%;
  padding: 1.1rem;
  border-radius: 20px;
  background: white;
  border: 1px solid rgba(37, 99, 235, 0.1);
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.06);
}

.mini-stat i {
  color: #2563eb;
  font-size: 1.5rem;
}

.mini-stat strong,
.mini-stat span {
  display: block;
}

.mini-stat strong {
  margin-top: 0.4rem;
  color: #0f172a;
  font-weight: 800;
}

.mini-stat span {
  color: #64748b;
  font-size: 0.86rem;
  line-height: 1.5;
}

.reset-card {
  width: 100%;
  padding: 2.2rem;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(37, 99, 235, 0.13);
  box-shadow: 0 30px 80px rgba(37, 99, 235, 0.18);
  backdrop-filter: blur(18px);
}

.reset-icon {
  width: 64px;
  height: 64px;
  border-radius: 22px;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: white;
  display: grid;
  place-items: center;
  font-size: 1.9rem;
  box-shadow: 0 16px 35px rgba(37, 99, 235, 0.28);
}

.reset-card-header h2 {
  margin-bottom: 0.45rem;
  font-weight: 900;
  color: #0f172a;
  letter-spacing: -0.04em;
}

.reset-card-header p {
  margin-bottom: 0;
  color: #64748b;
  font-size: 0.95rem;
}

.form-label {
  font-weight: 800;
  color: #0f172a;
  font-size: 0.9rem;
}

.custom-input {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #dbeafe;
  background: #f8fafc;
}

.custom-input .input-group-text {
  border: 0;
  background: #f8fafc;
  color: #2563eb;
  padding-left: 1rem;
  padding-right: 0.8rem;
}

.custom-input .form-control {
  border: 0;
  background: #f8fafc;
  min-height: 52px;
  color: #0f172a;
  box-shadow: none;
}

.custom-input .form-control::placeholder {
  color: #94a3b8;
}

.custom-input:focus-within {
  border-color: rgba(37, 99, 235, 0.5);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.btn-reset {
  min-height: 54px;
  border: 0;
  border-radius: 16px;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: white;
  font-weight: 900;
  box-shadow: 0 18px 38px rgba(37, 99, 235, 0.28);
  transition: 0.25s ease;
}

.btn-reset:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 48px rgba(37, 99, 235, 0.34);
}

.back-login a {
  color: #2563eb;
  font-weight: 800;
  text-decoration: none;
  font-size: 0.92rem;
}

.back-login a:hover {
  text-decoration: underline;
}

.reset-footer {
  margin-top: 1.6rem;
  padding-top: 1.2rem;
  border-top: 1px solid #e2e8f0;
  text-align: center;
  color: #94a3b8;
  font-size: 0.82rem;
}

@media (max-width: 575.98px) {
  .reset-section {
    padding: 32px 0;
  }

  .reset-card {
    padding: 1.5rem;
    border-radius: 24px;
  }
}
</style>
