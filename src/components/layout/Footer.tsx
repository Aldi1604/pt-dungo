export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-custom py-16">
        <div className="grid gap-14 lg:grid-cols-3">
          <div className="max-w-sm">
            <p className="text-2xl font-semibold tracking-tight text-slate-900">
              PT DUNGO REKSA
            </p>

            <p className="mt-6 leading-relaxed text-slate-600">
              Perusahaan kontraktor profesional yang
              berfokus pada pembangunan, renovasi,
              dan pengembangan proyek konstruksi
              dengan standar modern dan terpercaya.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Navigasi
            </p>

            <div className="mt-6 flex flex-col gap-4">
              <a
                href="#tentang"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Tentang Perusahaan
              </a>

              <a
                href="#layanan"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Layanan
              </a>

              <a
                href="#proyek"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Proyek
              </a>

              <a
                href="#tata-kelola"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Tata Kelola
              </a>

              <a
                href="#kontak"
                className="text-slate-600 transition hover:text-slate-900"
              >
                Kontak
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Informasi Kontak
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm text-slate-400">
                  Telepon / WhatsApp
                </p>

                <a
                  href="https://wa.me/6282367512141"
                  className="mt-2 block text-lg font-medium text-slate-900"
                >
                  +62 823 6751 2141
                </a>
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Email
                </p>

                <a
                  href="mailto:info@ptdungo.com"
                  className="mt-2 block text-lg font-medium text-slate-900"
                >
                  info@ptdungo.com
                </a>
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Alamat
                </p>

                <p className="mt-2 leading-relaxed text-slate-900">
                  Jl. Sei Bahkapuran,
                  Medan Petisah,
                  Kota Medan,
                  Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © 2025 PT Dungo Reksa. Seluruh hak cipta dilindungi.
          </p>

          <p>
            Website resmi perusahaan.
          </p>
        </div>
      </div>
    </footer>
  );
}