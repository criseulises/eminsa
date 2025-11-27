"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";

interface ProductCTAProps {
  productName: string;
}

export default function ProductCTA({ productName }: ProductCTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="py-20 bg-gradient-to-br from-eminsa-primary via-eminsa-secondary to-eminsa-dark relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              ¿Interesado en {productName}?
            </h2>
            <p className="text-xl text-gray-200">
              Nuestro equipo de expertos está listo para ayudarle. Obtenga una
              cotización personalizada hoy mismo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.a
              href="tel:+18095607773"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 smooth-transition text-center group"
            >
              <div className="bg-eminsa-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 smooth-transition">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2">Llámanos</h3>
              <p className="text-sm text-gray-200">+1 809 560 7773</p>
              <p className="text-xs text-gray-300 mt-2">Lun-Vie, 8AM-5:30PM</p>
            </motion.a>

            <motion.a
              href="mailto:info@eminsa.com?subject=Consulta sobre Transformador Monofásico"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 smooth-transition text-center group"
            >
              <div className="bg-eminsa-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 smooth-transition">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2">Email</h3>
              <p className="text-sm text-gray-200">info@eminsa.com</p>
              <p className="text-xs text-gray-300 mt-2">
                Respuesta en 24 horas
              </p>
            </motion.a>

            <motion.a
              href="https://wa.me/18095607773"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 smooth-transition text-center group"
            >
              <div className="bg-eminsa-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 smooth-transition">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-200">Chatea con nosotros</p>
              <p className="text-xs text-gray-300 mt-2">Atención inmediata</p>
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <Link
              href="/cotizacion"
              className="inline-flex items-center gap-2 bg-eminsa-accent hover:bg-eminsa-accent/90 text-white px-10 py-5 rounded-full font-bold text-lg smooth-transition shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              Solicitar Cotización Ahora
              <ArrowRight className="w-6 h-6" />
            </Link>
            <p className="text-white/80 text-sm mt-4">
              Sin compromiso • Respuesta en 24 horas • Asesoría gratuita
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
