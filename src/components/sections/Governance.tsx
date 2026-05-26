"use client";

import { motion } from "framer-motion";

export default function Governance() {
  return (
    <section
      id="tata-kelola"
      className="section-padding border-b border-slate-200 bg-white"
    >
      <div className="container-custom">
        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto max-w-5xl"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
              TATA KELOLA PERUSAHAAN
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Good Corporate Governance &
              Komitmen Anti-Suap
            </h2>
          </div>

          <div className="mt-16 grid gap-8">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10">
              <p className="text-lg leading-relaxed text-slate-700">
                PT Dungo Reksa berkomitmen penuh
                menjalankan bisnis yang bersih,
                transparan, dan bebas dari segala bentuk
                Korupsi, Kolusi, dan Nepotisme (KKN).
                Kami menerapkan kebijakan
                <span className="font-semibold text-slate-900">
                  {" "}
                  Zero Tolerance (Nol Toleransi)
                </span>
                {" "}terhadap penyuapan dan pemerasan.
              </p>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-10">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                KEBIJAKAN INTERNAL
              </p>

              <p className="mt-6 text-lg leading-relaxed text-slate-700">
                Seluruh insan PT Dungo Reksa dilarang keras
                memberikan atau menerima hadiah,
                gratifikasi, atau commitment fee
                dalam bentuk apa pun kepada/dari pihak ketiga,
                termasuk pejabat publik.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-lg font-semibold text-slate-900">
                  Transparansi
                </p>

                <p className="mt-4 leading-relaxed text-slate-600">
                  Menjalankan proses bisnis secara terbuka,
                  profesional, dan dapat dipertanggungjawabkan.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-lg font-semibold text-slate-900">
                  Integritas
                </p>

                <p className="mt-4 leading-relaxed text-slate-600">
                  Menjunjung tinggi etika kerja dan
                  kepatuhan terhadap regulasi perusahaan.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-lg font-semibold text-slate-900">
                  Profesionalisme
                </p>

                <p className="mt-4 leading-relaxed text-slate-600">
                  Mengutamakan kualitas kerja,
                  tanggung jawab, dan kepercayaan mitra bisnis.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}