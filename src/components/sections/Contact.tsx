"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="kontak"
      className="section-padding bg-slate-900"
    >
      <div className="container-custom">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          viewport={{
            once: true,
          }}
          className="overflow-hidden rounded-[3rem] bg-gradient-to-br from-slate-800 to-slate-900 p-10 md:p-16"
        >
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
                HUBUNGI KAMI
              </p>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Konsultasikan kebutuhan proyek Anda bersama PT Dungo Reksa.
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300">
                Tim kami siap membantu kebutuhan
                pembangunan, renovasi, dan pengembangan
                proyek dengan pendekatan profesional
                dan standar kerja modern.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-6">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Telepon / WhatsApp
                </p>

                <a
                  href="https://wa.me/6282367512141"
                  className="mt-4 block text-3xl font-semibold tracking-tight text-white transition hover:text-slate-300"
                >
                  +62 823 6751 2141
                </a>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Email
                </p>

                <a
                  href="mailto:info@ptdungo.com"
                  className="mt-4 block text-xl font-medium text-white transition hover:text-slate-300"
                >
                  info@ptdungo.com
                </a>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Alamat
                </p>

                <p className="mt-4 text-lg leading-relaxed text-white">
                  Jl. Sei Bahkapuran,
                  Medan Petisah,
                  Kota Medan,
                  Indonesia
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}