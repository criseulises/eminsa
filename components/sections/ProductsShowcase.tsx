"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Shield, Gauge, ArrowRight } from "lucide-react";

const products = [
  {
    title: "Transformadores Tipo Poste",
    category: "MTN",
    features: ["Monofásicos", "Trifásicos", "Autoprotegidos"],
    icon: Zap,
    link: "/mtn/productos/transformador-monofasico-tipo-poste",
  },
  {
    title: "Transformadores Pad Mounted",
    category: "MTN",
    features: ["Alta eficiencia", "Norma ANSI", "DOE-2016"],
    icon: Shield,
    link: "/mtn/productos",
  },
  {
    title: "Transformadores de Subestación",
    category: "MTN/EIC",
    features: ["Alta potencia", "Personalizado", "ISO 9001:2015"],
    icon: Gauge,
    link: "/mtn/productos",
  },
];

export default function ProductsShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-eminsa-dark mb-4">
            Productos Destacados
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transformadores de alta calidad fabricados bajo las normativas
            internacionales más exigentes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-md hover:shadow-xl smooth-transition group border border-gray-100"
            >
              <div className="bg-gradient-to-br from-eminsa-primary to-eminsa-accent w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 smooth-transition">
                <product.icon className="w-8 h-8 text-white" />
              </div>

              <span className="text-xs font-semibold text-eminsa-accent uppercase tracking-wider">
                {product.category}
              </span>
              <h3 className="text-2xl font-bold text-eminsa-dark mt-2 mb-4">
                {product.title}
              </h3>

              <ul className="space-y-2 mb-6">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-eminsa-accent rounded-full" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={product.link}
                className="inline-flex items-center gap-2 text-eminsa-primary font-semibold group-hover:gap-4 smooth-transition"
              >
                Ver detalles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/mtn/productos"
            className="inline-flex items-center gap-2 bg-eminsa-primary hover:bg-eminsa-secondary text-white px-8 py-4 rounded-full font-bold smooth-transition shadow-lg hover:shadow-xl"
          >
            Ver todos los productos
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
