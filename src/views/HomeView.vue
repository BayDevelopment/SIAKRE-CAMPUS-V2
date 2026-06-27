<template>
  <main>
    <!-- HERO -->
    <section class="hero-section">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="badge rounded-pill text-bg-light border px-3 py-2 mb-3">
              <i class="bi bi-stars text-primary me-1"></i>
              Platform Pengelolaan Dokumen Akreditasi
            </div>

            <h1 class="hero-title mb-4">
              Kelola Dokumen Akreditasi
              <span>Lebih Cepat & Terstruktur</span>
            </h1>

            <p class="hero-text mb-4">
              SIM Akreditasi Smart Campus membantu perguruan tinggi dalam mengelola dokumen, program
              studi, kriteria, sub-kriteria, versi dokumen, dan proses review secara digital.
            </p>

            <div class="d-flex flex-wrap gap-3">
              <a
                href="https://sidik.unival-cilegon.ac.id/admin/login"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-lg rounded-pill px-4 fw-semibold"
              >
                <i class="bi bi-box-arrow-in-right me-2"></i>
                Masuk ke Panel
              </a>

              <a href="#fitur" class="btn btn-outline-primary btn-lg rounded-pill px-4 fw-semibold">
                <i class="bi bi-arrow-down-circle me-2"></i>
                Lihat Fitur
              </a>
            </div>

            <div class="row g-3 mt-4">
              <div class="col-6 col-md-4">
                <div class="mini-stat">
                  <i class="bi bi-file-earmark-check"></i>
                  <strong>Dokumen</strong>
                  <span>Tersentral</span>
                </div>
              </div>

              <div class="col-6 col-md-4">
                <div class="mini-stat">
                  <i class="bi bi-shield-check"></i>
                  <strong>Akses</strong>
                  <span>Aman</span>
                </div>
              </div>

              <div class="col-6 col-md-4">
                <div class="mini-stat">
                  <i class="bi bi-graph-up-arrow"></i>
                  <strong>Monitoring</strong>
                  <span>Real-time</span>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="dashboard-preview">
              <div class="browser-bar">
                <span></span>
                <span></span>
                <span></span>
                <div>sidik.unival-cilegon.ac.id</div>
              </div>

              <div class="preview-content">
                <div class="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <small class="text-uppercase text-primary fw-bold">Dashboard Akreditasi</small>
                    <h4 class="fw-bold mb-0">Ringkasan Dokumen</h4>
                  </div>

                  <div class="preview-icon">
                    <i class="bi bi-file-earmark-text"></i>
                  </div>
                </div>

                <div class="row g-3 mb-4">
                  <div class="col-4">
                    <div class="status-card bg-primary-subtle">
                      <span>Total</span>
                      <strong class="text-primary">128</strong>
                    </div>
                  </div>

                  <div class="col-4">
                    <div class="status-card bg-success-subtle">
                      <span>Disetujui</span>
                      <strong class="text-success">96</strong>
                    </div>
                  </div>

                  <div class="col-4">
                    <div class="status-card bg-warning-subtle">
                      <span>Review</span>
                      <strong class="text-warning">24</strong>
                    </div>
                  </div>
                </div>

                <div class="table-card">
                  <div class="table-row table-head">
                    <span>Dokumen</span>
                    <span>Status</span>
                  </div>

                  <div class="table-row">
                    <span>Dokumen Kurikulum</span>
                    <em class="badge text-bg-primary">Diajukan</em>
                  </div>

                  <div class="table-row">
                    <span>Renstra Fakultas</span>
                    <em class="badge text-bg-warning">Review</em>
                  </div>

                  <div class="table-row">
                    <span>Laporan Kinerja</span>
                    <em class="badge text-bg-success">Disetujui</em>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FITUR -->
    <section id="fitur" class="section-padding">
      <div class="container">
        <div class="text-center mb-5">
          <span class="section-label">Fitur Unggulan</span>
          <h2 class="fw-bold mt-2">Semua Kebutuhan Akreditasi dalam Satu Sistem</h2>
          <p class="text-muted mb-0">
            Dirancang untuk membantu pengelolaan dokumen akreditasi agar lebih tertata.
          </p>
        </div>

        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-folder2-open"></i>
              </div>
              <h5>Manajemen Dokumen</h5>
              <p>Kelola dokumen berdasarkan fakultas, program studi, kriteria, dan sub-kriteria.</p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-arrow-repeat"></i>
              </div>
              <h5>Workflow Akreditasi</h5>
              <p>Pantau status dokumen dari draft, diajukan, review, revisi, hingga disetujui.</p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-clock-history"></i>
              </div>
              <h5>Versi Dokumen</h5>
              <p>Setiap perubahan dokumen dapat dilacak dengan riwayat versi yang rapi.</p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-bar-chart-line"></i>
              </div>
              <h5>Dashboard Interaktif</h5>
              <p>Visualisasi status dokumen untuk membantu monitoring dan pengambilan keputusan.</p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-person-lock"></i>
              </div>
              <h5>Akses Berbasis Role</h5>
              <p>Sistem akses lebih aman untuk admin, fakultas, prodi, dan pengguna terkait.</p>
            </div>
          </div>

          <div class="col-md-6 col-lg-4">
            <div class="feature-card">
              <div class="feature-icon">
                <i class="bi bi-cloud-arrow-down"></i>
              </div>
              <h5>Laporan & Ekspor</h5>
              <p>
                Dokumen dan data pendukung dapat dikelola untuk kebutuhan administrasi akreditasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- MANFAAT -->
    <section id="manfaat" class="benefit-section section-padding">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-5">
            <span class="section-label">Manfaat</span>
            <h2 class="fw-bold mt-2 mb-3">Akreditasi Lebih Siap, Data Lebih Rapi</h2>
            <p class="text-muted">
              Dengan sistem digital, proses pengumpulan, validasi, dan monitoring dokumen dapat
              dilakukan lebih efisien dan terstruktur.
            </p>
          </div>

          <div class="col-lg-7">
            <div class="row g-3">
              <div class="col-md-6">
                <div class="benefit-item">
                  <i class="bi bi-rocket-takeoff"></i>
                  <div>
                    <h6>Lebih Cepat</h6>
                    <p>Proses pengelolaan dokumen menjadi lebih efisien.</p>
                  </div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="benefit-item">
                  <i class="bi bi-database-check"></i>
                  <div>
                    <h6>Data Terpusat</h6>
                    <p>Dokumen tersimpan dalam satu sistem yang mudah diakses.</p>
                  </div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="benefit-item">
                  <i class="bi bi-people"></i>
                  <div>
                    <h6>Kolaborasi Mudah</h6>
                    <p>Unit kerja dapat mengelola dokumen sesuai perannya.</p>
                  </div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="benefit-item">
                  <i class="bi bi-shield-lock"></i>
                  <div>
                    <h6>Lebih Aman</h6>
                    <p>Akses sistem dikontrol berdasarkan hak pengguna.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  padding: 96px 0;
  background:
    radial-gradient(circle at top left, rgba(37, 99, 235, 0.16), transparent 35%),
    linear-gradient(135deg, #f8fbff 0%, #eef6ff 100%);
}

.hero-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px);
  background-size: 32px 32px;
  opacity: 0.7;
}

.hero-section .container {
  position: relative;
  z-index: 1;
}

.hero-title {
  font-size: clamp(2.4rem, 5vw, 4.6rem);
  font-weight: 900;
  line-height: 1.05;
  color: #0f172a;
  letter-spacing: -0.06em;
}

.hero-title span {
  display: block;
  color: #2563eb;
}

.hero-text {
  max-width: 620px;
  font-size: 1.12rem;
  color: #64748b;
  line-height: 1.8;
}

.mini-stat {
  height: 100%;
  padding: 1rem;
  border-radius: 18px;
  background: white;
  border: 1px solid rgba(37, 99, 235, 0.1);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
}

.mini-stat i {
  color: #2563eb;
  font-size: 1.4rem;
}

.mini-stat strong,
.mini-stat span {
  display: block;
}

.mini-stat strong {
  margin-top: 0.35rem;
  color: #0f172a;
}

.mini-stat span {
  color: #64748b;
  font-size: 0.85rem;
}

.dashboard-preview {
  border-radius: 30px;
  overflow: hidden;
  background: white;
  box-shadow: 0 30px 80px rgba(37, 99, 235, 0.18);
  border: 1px solid rgba(37, 99, 235, 0.12);
}

.browser-bar {
  height: 54px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  background: #0f172a;
}

.browser-bar span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #ef4444;
}

.browser-bar span:nth-child(2) {
  background: #f59e0b;
}

.browser-bar span:nth-child(3) {
  background: #22c55e;
}

.browser-bar div {
  margin-left: 12px;
  flex: 1;
  text-align: center;
  color: #94a3b8;
  font-size: 0.8rem;
  background: rgba(148, 163, 184, 0.16);
  border-radius: 8px;
  padding: 0.35rem;
}

.preview-content {
  padding: 2rem;
}

.preview-icon {
  width: 46px;
  height: 46px;
  border-radius: 16px;
  background: #eff6ff;
  color: #2563eb;
  display: grid;
  place-items: center;
}

.status-card {
  border-radius: 18px;
  padding: 1rem;
}

.status-card span {
  display: block;
  font-size: 0.8rem;
  color: #64748b;
}

.status-card strong {
  display: block;
  font-size: 1.8rem;
}

.table-card {
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  overflow: hidden;
}

.table-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid #e2e8f0;
  align-items: center;
}

.table-row:last-child {
  border-bottom: 0;
}

.table-head {
  background: #f8fafc;
  font-weight: 700;
  color: #475569;
}

.section-padding {
  padding: 90px 0;
}

.section-label {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-weight: 700;
  font-size: 0.85rem;
}

.feature-card {
  height: 100%;
  padding: 2rem;
  border-radius: 26px;
  background: white;
  border: 1px solid #e2e8f0;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.06);
  transition: 0.25s ease;
}

.feature-card:hover {
  transform: translateY(-6px);
  border-color: rgba(37, 99, 235, 0.35);
  box-shadow: 0 26px 60px rgba(37, 99, 235, 0.12);
}

.feature-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: white;
  display: grid;
  place-items: center;
  font-size: 1.7rem;
  margin-bottom: 1.3rem;
}

.feature-card h5 {
  font-weight: 800;
  color: #0f172a;
}

.feature-card p {
  color: #64748b;
  line-height: 1.7;
  margin-bottom: 0;
}

.benefit-section {
  background: linear-gradient(135deg, #f8fbff, #eef6ff);
}

.benefit-item {
  height: 100%;
  display: flex;
  gap: 1rem;
  padding: 1.3rem;
  border-radius: 22px;
  background: white;
  border: 1px solid rgba(37, 99, 235, 0.1);
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.05);
}

.benefit-item i {
  width: 46px;
  height: 46px;
  flex: 0 0 46px;
  border-radius: 16px;
  background: #eff6ff;
  color: #2563eb;
  display: grid;
  place-items: center;
  font-size: 1.35rem;
}

.benefit-item h6 {
  font-weight: 800;
  margin-bottom: 0.25rem;
}

.benefit-item p {
  color: #64748b;
  margin-bottom: 0;
  font-size: 0.95rem;
}
</style>
