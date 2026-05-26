"use client";

import Link from "next/link";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl"
    >
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-slate-900"
          >
            PT DUNGO
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            <a
              href="#tentang"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              Tentang
            </a>

            <a
              href="#layanan"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              Layanan
            </a>

            <a
              href="#proyek"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              Proyek
            </a>

            <a
              href="#kontak"
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden text-right lg:block">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Hubungi
              </p>

              <p className="text-sm font-semibold text-slate-900">
                +62 823 6751 2141
              </p>
            </div>

            <a
              href="https://wa.me/6282367512141"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}