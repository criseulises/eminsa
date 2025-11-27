"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail } from "lucide-react";

interface ProductHeroProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export default function ProductHero({
  title,
  subtitle,
  description,
  image,
}: ProductHeroProps) {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 bg-eminsa-primary/10 text-eminsa-primary rounded-full text-sm font-semibold mb-4">
              EMINSA MTN
            </span>

            <h1 className="text-4xl lg:text-5xl font-bold text-eminsa-dark mb-4 leading-tight">
              {title}
            </h1>

            <p className="text-xl text-eminsa-primary font-semibold mb-6">
              {subtitle}
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-eminsa-primary hover:bg-eminsa-secondary text-white px-8 py-4 rounded-full font-bold smooth-transition shadow-lg hover:shadow-xl"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </Link>

              <a
                href="tel:+18095607773"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-eminsa-primary border-2 border-eminsa-primary px-8 py-4 rounded-full font-bold smooth-transition"
              >
                <Phone className="w-5 h-5" />
                Llamar Ahora
              </a>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-eminsa-primary">50+</p>
                <p className="text-sm text-gray-600">Años de experiencia</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-eminsa-primary">ISO</p>
                <p className="text-sm text-gray-600">9001:2015</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-eminsa-primary">DOE</p>
                <p className="text-sm text-gray-600">2016 Compliant</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eminsa-dark/30 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
              <p className="text-sm text-gray-600 mb-1">Certificado por</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-eminsa-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-eminsa-primary font-bold text-xs">
                    CIDET
                  </span>
                </div>
                <div className="w-12 h-12 bg-eminsa-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-eminsa-primary font-bold text-xs">
                    UL
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
