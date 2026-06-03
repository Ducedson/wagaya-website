"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-r from-blue-700 to-blue-500 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold"
        >
          Transformamos a Presença Digital da Sua Empresa
        </motion.h1>

        <p className="mt-6 text-xl max-w-2xl">
          Websites corporativos, emails profissionais,
          domínios e hospedagem de alta performance.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-white text-blue-700 px-6 py-3 rounded-lg">
            Solicitar Orçamento
          </button>

          <button className="border border-white px-6 py-3 rounded-lg">
            WhatsApp
          </button>
        </div>

      </div>
    </section>
  );
}