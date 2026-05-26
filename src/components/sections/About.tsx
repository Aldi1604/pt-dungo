"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="tentang"
      className="section-padding border-b border-slate-200"
    >
      <div className="container-custom">
        <div className="grid gap-20 lg:grid-cols-2">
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
              duration: 0.7,
            }}
            viewport={{
              once: true,
            }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
              TENTANG PERUSAHAAN
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Mitra konstruksi profesional
              dengan standar kerja modern.
            </h2>
          </motion.div>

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
              duration: 0.7,
              delay: 0.1,
            }}
            viewport={{
              once: true,
            }}
            className="space-y-8"
          >
            <p className="text-lg leading-relaxed text-slate-600">
              PT Dungo merupakan perusahaan kontraktor
              yang bergerak di bidang pembangunan,
              renovasi, dan pengembangan proyek konstruksi
              dengan fokus pada kualitas, efisiensi,
              dan ketepatan waktu pengerjaan.
            </p>

            <p className="text-lg leading-relaxed text-slate-600">
              Kami percaya bahwa setiap proyek harus
              dikerjakan dengan perencanaan matang,
              eksekusi presisi, serta standar profesional
              untuk menghasilkan bangunan yang kuat,
              aman, dan bernilai jangka panjang.
            </p>

            <div className="grid gap-6 pt-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-4xl font-semibold text-slate-900">
                  100+
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  Proyek konstruksi dan renovasi
                  telah diselesaikan.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-4xl font-semibold text-slate-900">
                  30+
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  Tahun pengalaman dalam
                  industri konstruksi.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}