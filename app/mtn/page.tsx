import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  Factory,
  FileCheck,
  Award,
  BookOpen,
  ArrowRight,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "Productos",
    description: "Amplia línea de transformadores de fabricación nacional",
    href: "/mtn/productos",
  },
  {
    icon: FileCheck,
    title: "Normativa",
    description: "ANSI, DOE-2016, ISO 9001:2015",
    href: "/mtn/normativa",
  },
  {
    icon: Award,
    title: "Certificaciones",
    description: "CIDET, UL y certificaciones internacionales",
    href: "/mtn/certificaciones",
  },
  {
    icon: BookOpen,
    title: "Recursos",
    description: "Fichas técnicas, manuales y calculadoras",
    href: "/mtn/recursos",
  },
];

export default function MTNPage() {
  return (
    <div className="min-h-screen pt-32">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-eminsa-dark to-eminsa-primary text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://st2.depositphotos.com/1011643/5722/i/950/depositphotos_57227247-stock-photo-engineer-in-substation-control-room.jpg"
            alt="MTN Background"
            fill
            className="object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={[{ label: "EMINSA MTN" }]} />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4 text-eminsa-accent" />
              <span className="text-sm font-medium">
                Manufactura de Transformadores Nuevos
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              EMINSA MTN
            </h1>

            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Presentamos una amplia gama de transformadores y sistemas
              eléctricos, diseñados para optimizar el rendimiento y la
              eficiencia energética de su infraestructura.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-eminsa-accent hover:bg-eminsa-accent/90 text-white px-8 py-4 rounded-full font-bold smooth-transition"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/mtn/productos"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold smooth-transition border-2 border-white/30"
              >
                Ver Productos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-xl smooth-transition group border border-gray-100"
              >
                <div className="bg-gradient-to-br from-eminsa-primary to-eminsa-accent w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 smooth-transition">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-eminsa-dark mb-2 group-hover:text-eminsa-primary smooth-transition">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {feature.description}
                </p>
                <div className="flex items-center gap-2 text-eminsa-primary font-semibold group-hover:gap-4 smooth-transition">
                  Ver más
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Navigation */}
      <section className="py-12 bg-eminsa-primary">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/mtn/productos"
              className="px-6 py-3 bg-white text-eminsa-primary rounded-full font-semibold hover:bg-gray-100 smooth-transition"
            >
              Productos
            </Link>
            <Link
              href="/mtn/normativa"
              className="px-6 py-3 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 smooth-transition"
            >
              Normativa
            </Link>
            <Link
              href="/mtn/certificaciones"
              className="px-6 py-3 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 smooth-transition"
            >
              Certificaciones
            </Link>
            <Link
              href="/mtn/recursos"
              className="px-6 py-3 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 smooth-transition"
            >
              Recursos
            </Link>
            <Link
              href="/cotizacion"
              className="px-6 py-3 bg-eminsa-accent text-white rounded-full font-semibold hover:bg-eminsa-accent/90 smooth-transition"
            >
              Cotizaciones
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
