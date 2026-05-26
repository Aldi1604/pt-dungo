"use client";

import Image from "next/image";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200">
      <div className="container-custom">
        <div className="grid min-h-[calc(100vh-80px)] items-center gap-20 py-20 lg:grid-cols-2">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
              PT DUNGO
            </p>

            <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight text-slate-900 md:text-7xl">
              Membangun proyek konstruksi dengan standar modern dan kualitas terpercaya.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600">
              PT Dungo menghadirkan layanan konstruksi,
              pembangunan, renovasi, dan pengembangan
              proyek dengan eksekusi profesional,
              efisien, dan tepat waktu.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/6282367512141"
                className="rounded-full bg-slate-900 px-7 py-4 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Konsultasi Sekarang
              </a>

              <a
                href="#proyek"
                className="rounded-full border border-slate-300 px-7 py-4 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
              >
                Lihat Proyek
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-10">
              <div>
                <p className="text-3xl font-semibold text-slate-900">
                  100+
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Proyek Selesai
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-slate-900">
                  30+
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Tahun Pengalaman
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-slate-900">
                  24/7
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Support Project
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-slate-100" />

            <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-slate-200/60" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
              <Image
                src="/images/hero-project.jpg"
                alt="Proyek konstruksi modern PT Dungo"
                width={1200}
                height={1400}
                priority
                className="h-[700px] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}