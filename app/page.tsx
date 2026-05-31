import Link from "next/link";

export default function Home() {
  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-logo">
          <Link href="/">
            <b>Absensi</b> App
          </Link>
        </div>

        <div className="card card-outline card-primary">
          <div className="card-body login-card-body">
            <p className="login-box-msg">Masuk untuk melanjutkan</p>

            <form action="#" method="post">
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  name="email"
                  autoComplete="email"
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-envelope" />
                  </div>
                </div>
              </div>

              <div className="input-group mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  name="password"
                  autoComplete="current-password"
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock" />
                  </div>
                </div>
              </div>

              <div className="row align-items-center mb-3">
                <div className="col-8">
                  <div className="icheck-primary d-inline">
                    <input type="checkbox" id="remember" />
                    <label htmlFor="remember">Ingat saya</label>
                  </div>
                </div>

                <div className="col-4">
                  <button type="submit" className="btn btn-primary btn-block">
                    Masuk
                  </button>
                </div>
              </div>
            </form>

            <p className="mb-1">
              <a href="#">Lupa password?</a>
            </p>
            <p className="mb-0 text-sm text-muted">
              Hubungi admin jika belum memiliki akun.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
