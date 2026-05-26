"use client";

import Image from "next/image";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Pembangunan Gedung Kantor",
    category: "Konstruksi Bangunan",

    image: "/images/projects/project-1.png",

    alt: "Proyek pembangunan gedung kantor modern oleh PT Dungo",
  },

  {
    title: "Renovasi Interior Komersial",
    category: "Renovasi",

    image: "/images/projects/project-2.png",

    alt: "Proyek renovasi interior komersial oleh PT Dungo",
  },

  {
    title: "Pembangunan Area Industri",
    category: "Industrial",

    image: "/images/projects/project-3.png",

    alt: "Proyek pembangunan area industri oleh PT Dungo",
  },

  {
    title: "Pembangunan Rumah Modern",
    category: "Residential",

    image: "/images/projects/project-4.png",

    alt: "Proyek pembangunan rumah modern oleh PT Dungo",
  },
];

export default function Projects() {
  return (
    <section
      id="proyek"
      className="section-padding border-b border-slate-200 bg-slate-50"
    >
      <div className="container-custom">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">
              PROYEK
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Proyek konstruksi dengan
              eksekusi detail dan kualitas modern.
            </h2>
          </div>

          <p className="max-w-md text-lg leading-relaxed text-slate-600">
            Dokumentasi beberapa proyek yang telah
            dikerjakan PT Dungo dengan standar
            profesional dan pengerjaan presisi.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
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
              className="group"
            >
              <div className="overflow-hidden rounded-[2rem] bg-white">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-8">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                    {project.category}
                  </p>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
                    {project.title}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}