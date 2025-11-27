"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";

export default function CTASection() {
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
          className="max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            ¿Listo para optimizar su infraestructura eléctrica?
          </h2>
          <p className="text-xl text-gray-200 mb-12">
            Nuestro equipo de expertos está listo para ayudarle con soluciones
            personalizadas. Contáctenos hoy mismo.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 smooth-transition"
            >
              <Phone className="w-8 h-8 text-eminsa-accent mx-auto mb-3" />
              <h3 className="font-bold mb-2">Llámanos</h3>
              <p className="text-sm text-gray-200">+506 2222-2222</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 smooth-transition"
            >
              <Mail className="w-8 h-8 text-eminsa-accent mx-auto mb-3" />
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-sm text-gray-200">info@eminsa.com</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 smooth-transition"
            >
              <MessageCircle className="w-8 h-8 text-eminsa-accent mx-auto mb-3" />
              <h3 className="font-bold mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-200">Chatea con nosotros</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/cotizacion"
              className="inline-flex items-center justify-center gap-2 bg-eminsa-accent hover:bg-eminsa-accent/90 text-white px-8 py-4 rounded-full font-bold text-lg smooth-transition shadow-xl hover:shadow-2xl"
            >
              Solicitar Cotización
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-eminsa-primary px-8 py-4 rounded-full font-bold text-lg smooth-transition shadow-xl"
            >
              Agenda Una Cita
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
