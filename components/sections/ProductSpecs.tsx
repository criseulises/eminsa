"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle } from "lucide-react";

interface SpecItem {
  label: string;
  value: string;
}

interface SpecCategory {
  category: string;
  items: SpecItem[];
}

interface ProductSpecsProps {
  specs: SpecCategory[];
  benefits: string[];
}

export default function ProductSpecs({ specs, benefits }: ProductSpecsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Specifications - Takes 2 columns */}
          <div className="lg:col-span-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-3xl font-bold text-eminsa-dark mb-8"
            >
              Especificaciones Técnicas
            </motion.h2>

            <div className="space-y-8">
              {specs.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: categoryIndex * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-md"
                >
                  <h3 className="text-xl font-bold text-eminsa-primary mb-6 pb-3 border-b border-gray-200">
                    {category.category}
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    {category.items.map((item) => (
                      <div
                        key={item.label}
                        className="flex justify-between items-start gap-4 p-3 rounded-lg hover:bg-gray-50 smooth-transition"
                      >
                        <span className="text-gray-600 font-medium">
                          {item.label}:
                        </span>
                        <span className="text-eminsa-dark font-semibold text-right">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Benefits - Takes 1 column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-eminsa-dark mb-8">
              Beneficios
            </h2>

            <div className="bg-gradient-to-br from-eminsa-primary to-eminsa-secondary rounded-xl p-8 text-white shadow-xl">
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-eminsa-accent" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-sm opacity-90 mb-4">
                  ¿Necesita especificaciones personalizadas?
                </p>
                <a
                  href="/cotizacion"
                  className="inline-block bg-white text-eminsa-primary px-6 py-3 rounded-full font-bold hover:bg-gray-100 smooth-transition"
                >
                  Contáctenos
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
