import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Globe, Package, BookOpen, ArrowRight } from "lucide-react";

const brands = [
  "Schneider Electric",
  "Hammond Power Solutions",
  "Southwire",
  "Top Cable",
  "Chardon",
  "Elpitia",
  "INATRA",
];

const features = [
  {
    icon: Package,
    title: "Productos",
    description: "Marcas internacionales de primera calidad",
    href: "/eic/productos",
  },
  {
    icon: Globe,
    title: "Marcas",
    description: "Representación exclusiva de marcas líderes",
    href: "/eic/marcas",
  },
  {
    icon: BookOpen,
    title: "Recursos",
    description: "Catálogos y fichas técnicas",
    href: "/eic/recursos",
  },
];

export default function EICPage() {
  return (
    <div className="min-h-screen pt-32">
      <section className="relative bg-gradient-to-br from-purple-900 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={[{ label: "EMINSA EIC" }]} />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4 text-purple-300" />
              <span className="text-sm font-medium">
                International Corporation LLC
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">EMINSA EIC</h1>

            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              Representamos las marcas internacionales más prestigiosas del
              sector eléctrico, ofreciendo productos de la más alta calidad y
              tecnología de punta.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-purple-400 hover:bg-purple-300 text-purple-900 px-8 py-4 rounded-full font-bold smooth-transition"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/eic/productos"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold smooth-transition border-2 border-white/30"
              >
                Ver Productos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Marcas que Representamos
          </h2>
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {brands.map((brand) => (
              <div
                key={brand}
                className="px-6 py-3 bg-gray-100 rounded-lg font-semibold text-gray-700 hover:bg-purple-100 hover:text-purple-700 smooth-transition"
              >
                {brand}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-xl smooth-transition group"
              >
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 smooth-transition">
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
