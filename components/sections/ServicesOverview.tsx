"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Factory,
  Wrench,
  Globe,
  Settings,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Factory,
    title: "EMINSA MTN",
    subtitle: "Manufactura de Transformadores Nuevos",
    description:
      "Fabricación de transformadores de alta calidad con normativas ANSI y DOE-2016.",
    href: "/mtn",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Wrench,
    title: "EMINSA RST",
    subtitle: "Reparación y Servicio",
    description:
      "Servicios especializados en reparación y mantenimiento de transformadores.",
    href: "/rst",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Globe,
    title: "EMINSA EIC",
    subtitle: "International Corporation",
    description:
      "Representación de marcas internacionales: Schneider, Hammond, Southwire.",
    href: "/eic",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Settings,
    title: "Servicios y Proyectos",
    subtitle: "Soluciones Integrales",
    description:
      "Mantenimiento preventivo, correctivo e ingeniería de proyectos eléctricos.",
    href: "/servicios",
    color: "from-orange-500 to-orange-600",
  },
];

export default function ServicesOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-eminsa-dark mb-4">
            Nuestras Divisiones
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Soluciones especializadas para cada necesidad en el sector eléctrico
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="block h-full bg-white rounded-xl shadow-md hover:shadow-2xl smooth-transition group overflow-hidden"
              >
                <div
                  className={`h-2 bg-gradient-to-r ${service.color} group-hover:h-3 smooth-transition`}
                />
                <div className="p-6">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-r ${service.color} mb-4 group-hover:scale-110 smooth-transition`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-eminsa-dark mb-1 group-hover:text-eminsa-primary smooth-transition">
                    {service.title}
                  </h3>
                  <p className="text-sm text-eminsa-primary font-semibold mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-eminsa-primary font-semibold group-hover:gap-4 smooth-transition">
                    Ver más
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
