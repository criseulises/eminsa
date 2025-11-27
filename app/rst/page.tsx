import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Wrench, Cog, Shield, BookOpen, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Cog,
    title: "Productos",
    description: "Soluciones tecnológicas para sistemas eléctricos",
    href: "/rst/productos",
  },
  {
    icon: Shield,
    title: "Servicios",
    description: "Reparación y mantenimiento especializado",
    href: "/rst/servicios",
  },
  {
    icon: BookOpen,
    title: "Recursos",
    description: "Documentación técnica y guías",
    href: "/rst/recursos",
  },
];

export default function RSTPage() {
  return (
    <div className="min-h-screen pt-32">
      <section className="relative bg-gradient-to-br from-green-900 to-green-600 text-white py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={[{ label: "EMINSA RST" }]} />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Wrench className="w-4 h-4 text-green-300" />
              <span className="text-sm font-medium">
                Reparación y Servicio de Transformadores
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">EMINSA RST</h1>

            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              Servicios y productos tecnológicos relacionados con sistemas
              eléctricos, redes y automatización para garantizar el máximo
              rendimiento de su infraestructura.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-green-400 hover:bg-green-300 text-green-900 px-8 py-4 rounded-full font-bold smooth-transition"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/rst/servicios"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold smooth-transition border-2 border-white/30"
              >
                Ver Servicios
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-xl smooth-transition group"
              >
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 smooth-transition">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
