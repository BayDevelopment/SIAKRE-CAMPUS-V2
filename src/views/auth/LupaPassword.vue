<script setup></script>

<template>
  <main class="forgot-section">
    <div class="container">
      <div class="row align-items-center justify-content-center g-5">
        <!-- LEFT CONTENT -->
        <div class="col-lg-6 d-none d-lg-block">
          <div class="forgot-hero">
            <span class="section-label mb-4">
              <i class="bi bi-envelope-check me-2"></i>
              Pemulihan Akun
            </span>

            <h1 class="forgot-title">
              Lupa
              <span>Password?</span>
            </h1>

            <p class="forgot-text mt-4">
              Jangan khawatir. Masukkan email akun kamu, lalu sistem akan membantu proses pemulihan
              password dengan aman.
            </p>

            <div class="row g-3 mt-4">
              <div class="col-6">
                <div class="mini-stat">
                  <i class="bi bi-shield-check"></i>
                  <strong>Aman</strong>
                  <span>Proses verifikasi akun</span>
                </div>
              </div>

              <div class="col-6">
                <div class="mini-stat">
                  <i class="bi bi-lightning-charge"></i>
                  <strong>Cepat</strong>
                  <span>Link reset dikirim ke email</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- FORGOT CARD -->
        <div class="col-12 col-md-8 col-lg-5">
          <div class="forgot-card">
            <div class="forgot-card-header text-center">
              <div class="forgot-icon mx-auto mb-3">
                <i class="bi bi-key"></i>
              </div>

              <h2>Lupa Password</h2>
              <p>Masukkan email untuk menerima link reset password</p>
            </div>

            <form class="mt-4">
              <div class="mb-4">
                <label class="form-label">Email</label>

                <div class="input-group custom-input">
                  <span class="input-group-text">
                    <i class="bi bi-envelope"></i>
                  </span>
                  <input type="email" class="form-control" placeholder="Masukkan email terdaftar" />
                </div>
              </div>

              <button type="submit" class="btn-forgot w-100">
                Kirim Link Reset
                <i class="bi bi-send ms-2"></i>
              </button>

              <div class="back-login mt-4 text-center">
                <RouterLink to="/auth/login">
                  <i class="bi bi-arrow-left me-1"></i>
                  Kembali ke Login
                </RouterLink>
              </div>
            </form>

            <div class="forgot-footer">
              <span>© 2026 Sistem Informasi Akreditasi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.forgot-section {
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

.forgot-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px);
  background-size: 32px 32px;
  opacity: 0.75;
}

.forgot-section .container {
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

.forgot-title {
  font-size: clamp(2.4rem, 5vw, 4.4rem);
  font-weight: 900;
  line-height: 1.05;
  color: #0f172a;
  letter-spacing: -0.06em;
}

.forgot-title span {
  display: block;
  color: #2563eb;
}

.forgot-text {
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

.forgot-card {
  width: 100%;
  padding: 2.2rem;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(37, 99, 235, 0.13);
  box-shadow: 0 30px 80px rgba(37, 99, 235, 0.18);
  backdrop-filter: blur(18px);
}

.forgot-icon {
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

.forgot-card-header h2 {
  margin-bottom: 0.45rem;
  font-weight: 900;
  color: #0f172a;
  letter-spacing: -0.04em;
}

.forgot-card-header p {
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

.btn-forgot {
  min-height: 54px;
  border: 0;
  border-radius: 16px;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: white;
  font-weight: 900;
  box-shadow: 0 18px 38px rgba(37, 99, 235, 0.28);
  transition: 0.25s ease;
}

.btn-forgot:hover {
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

.forgot-footer {
  margin-top: 1.6rem;
  padding-top: 1.2rem;
  border-top: 1px solid #e2e8f0;
  text-align: center;
  color: #94a3b8;
  font-size: 0.82rem;
}

@media (max-width: 575.98px) {
  .forgot-section {
    padding: 32px 0;
  }

  .forgot-card {
    padding: 1.5rem;
    border-radius: 24px;
  }
}
</style>
