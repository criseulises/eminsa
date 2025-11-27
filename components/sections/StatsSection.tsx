"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Briefcase, Award, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "50+",
    label: "Años de Experiencia",
    color: "text-blue-500",
  },
  {
    icon: Briefcase,
    value: "1000+",
    label: "Proyectos Completados",
    color: "text-green-500",
  },
  {
    icon: Users,
    value: "500+",
    label: "Clientes Satisfechos",
    color: "text-purple-500",
  },
  {
    icon: TrendingUp,
    value: "99%",
    label: "Tasa de Éxito",
    color: "text-orange-500",
  },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="text-center group hover:scale-105 smooth-transition"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 group-hover:bg-eminsa-primary/10 smooth-transition`}
              >
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <h3 className="text-4xl font-bold text-eminsa-dark mb-2">
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
