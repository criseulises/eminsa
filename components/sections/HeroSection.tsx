"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Zap, Shield, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-eminsa-dark via-eminsa-primary to-eminsa-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://ideatsg.com/wp-content/uploads/2022/10/485784642_d1.jpg"
          alt="EMINSA Background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-eminsa-dark/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Zap className="w-4 h-4 text-eminsa-accent" />
              <span className="text-sm font-medium">
                Transformando tu energía DESDE 1973
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              ¡Viva la verdadera{" "}
              <span className="text-eminsa-accent">eficiencia eléctrica</span>!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-200 mb-8 leading-relaxed"
            >
              Descubra soluciones integrales en la fabricación y mantenimiento
              de sistemas eléctricos que optimizan la eficiencia y garantizan la
              seguridad de su infraestructura.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-eminsa-accent hover:bg-eminsa-accent/90 text-white px-8 py-4 rounded-full font-bold text-lg smooth-transition shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Solicitar una Cotización
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/servicios"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg smooth-transition border-2 border-white/30"
              >
                Ver Servicios
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/20"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-8 h-8 text-eminsa-accent" />
                <div>
                  <p className="font-bold">ISO 9001:2015</p>
                  <p className="text-sm text-gray-300">Certificado</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-8 h-8 text-eminsa-accent" />
                <div>
                  <p className="font-bold">+50 Años</p>
                  <p className="text-sm text-gray-300">De experiencia</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-eminsa-accent/20 blur-3xl rounded-full" />
              <Image
                src="https://www.arkconcr.com/wp-content/uploads/2024/11/Por-que-contratar-un-ingeniero-electrico-en-la-Zona-Sur.webp"
                alt="Ingeniero eléctrico EMINSA"
                width={600}
                height={700}
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
