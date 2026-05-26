"use client";

import {
  Building2,
  Hammer,
  HardHat,
  Ruler,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    title: "Konstruksi Bangunan",
    description:
      "Pembangunan gedung, rumah, dan fasilitas dengan standar konstruksi modern dan kualitas terpercaya.",

    icon: Building2,
  },

  {
    title: "Renovasi & Remodeling",
    description:
      "Layanan renovasi bangunan untuk meningkatkan fungsi, tampilan, dan kualitas struktur proyek.",

    icon: Hammer,
  },

  {
    title: "Manajemen Proyek",
    description:
      "Pengawasan dan pengelolaan proyek konstruksi secara profesional agar berjalan efisien dan tepat waktu.",

    icon: HardHat,
  },

  {
    title: "Perencanaan Teknik",
    description:
      "Perencanaan teknis dan pengukuran proyek dengan pendekatan presisi dan standar industri.",

    icon: Ruler,
  },
];

export default function Services() {
  return (
    <section
      id="layanan"
      className="section-padding border-b border-slate-200 bg-white"
    >
      <div className="container-custom">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
            LAYANAN
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Solusi konstruksi modern
            untuk berbagai kebutuhan proyek.
          </h2>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{
                  once: true,
                }}
                whileHover={{
                  y: -4,
                }}
                className="group rounded-[2rem] border border-slate-200 bg-slate-50 p-10 transition"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <Icon
                    size={26}
                    className="text-slate-900"
                  />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-5 leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-8 h-px w-full bg-slate-200 transition group-hover:bg-slate-400" />

                <p className="mt-6 text-sm font-medium text-slate-500">
                  PT DUNGO
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}