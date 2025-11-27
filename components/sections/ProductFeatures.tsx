"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Zap, Award, CheckCircle } from "lucide-react";

const iconMap = {
  Shield,
  Zap,
  Award,
  CheckCircle,
};

interface Feature {
  iconName: string;
  title: string;
  description: string;
}

interface ProductFeaturesProps {
  features: Feature[];
}

export default function ProductFeatures({ features }: ProductFeaturesProps) {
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
          <h2 className="text-4xl font-bold text-eminsa-dark mb-4">
            Características Principales
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tecnología de vanguardia para garantizar máxima confiabilidad
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.iconName as keyof typeof iconMap] || Shield;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-md hover:shadow-xl smooth-transition group border border-gray-100"
              >
                <div className="bg-gradient-to-br from-eminsa-primary to-eminsa-accent w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 smooth-transition">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-eminsa-dark mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
