import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  Settings,
  Activity,
  Wrench,
  ShieldCheck,
  AlertCircle,
  Lightbulb,
  Microscope,
  Truck,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Servicios Especiales",
    description: "Soluciones personalizadas para necesidades específicas",
    href: "/servicios/especiales",
  },
  {
    icon: Activity,
    title: "Preventivo - Predictivo",
    description: "Mantenimiento planificado para evitar fallas",
    href: "/servicios/preventivo",
  },
  {
    icon: Wrench,
    title: "Correctivo en Campo",
    description: "Reparaciones urgentes in situ",
    href: "/servicios/correctivo",
  },
  {
    icon: Settings,
    title: "Mantenimiento Integral",
    description: "Gestión completa de sistemas eléctricos",
    href: "/servicios/integral",
  },
  {
    icon: AlertCircle,
    title: "Emergencias",
    description: "Respuesta rápida 24/7",
    href: "/servicios/emergencias",
  },
  {
    icon: Lightbulb,
    title: "Ingeniería y Gestión de Proyectos",
    description: "Diseño y ejecución de proyectos eléctricos",
    href: "/servicios/ingenieria",
  },
  {
    icon: Microscope,
    title: "Pruebas de Laboratorio",
    description: "Análisis y diagnóstico especializado",
    href: "/servicios/pruebas",
  },
  {
    icon: Truck,
    title: "Alquiler de Equipos",
    description: "Equipamiento eléctrico en renta",
    href: "/servicios/alquiler",
  },
];

export default function ServiciosPage() {
  return (
    <div className="min-h-screen pt-32">
      <section className="relative bg-gradient-to-br from-orange-900 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Breadcrumbs items={[{ label: "Servicios" }]} />

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Settings className="w-4 h-4 text-orange-300" />
              <span className="text-sm font-medium">
                Servicios y Proyectos
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Nuestros Servicios
            </h1>

            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              Servicios fuera de planta orientados al mantenimiento, ingeniería
              y soporte técnico. Garantizamos la continuidad operativa de su
              infraestructura eléctrica.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/cotizacion"
                className="inline-flex items-center justify-center gap-2 bg-orange-400 hover:bg-orange-300 text-orange-900 px-8 py-4 rounded-full font-bold smooth-transition"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold smooth-transition border-2 border-white/30"
              >
                Contactar
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Soluciones Especializadas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ofrecemos una amplia gama de servicios profesionales para
              mantener su infraestructura eléctrica en óptimas condiciones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-xl smooth-transition group border border-gray-100"
              >
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 smooth-transition">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 smooth-transition">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-4 smooth-transition">
                  Ver más
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
