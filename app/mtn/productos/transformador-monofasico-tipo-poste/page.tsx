import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProductHero from "@/components/sections/ProductHero";
import ProductSpecs from "@/components/sections/ProductSpecs";
import ProductFeatures from "@/components/sections/ProductFeatures";
import ProductCTA from "@/components/sections/ProductCTA";
import {
  Shield,
  Zap,
  Award,
  CheckCircle,
  Download,
  PhoneCall,
} from "lucide-react";

const productData = {
  title: "Transformador Monofásico Tipo Poste",
  subtitle: "Distribución eléctrica aérea de alta eficiencia",
  description:
    "Transformadores monofásicos tipo poste diseñados para suministrar energía de forma confiable a hogares y pequeñas industrias. Fabricados bajo normas ANSI y DOE-2016.",
  image:
    "https://st2.depositphotos.com/1011643/5722/i/950/depositphotos_57227247-stock-photo-engineer-in-substation-control-room.jpg",
  specs: [
    {
      category: "Potencia",
      items: [
        { label: "Rango de potencia", value: "5 kVA - 167 kVA" },
        { label: "Voltaje primario", value: "Hasta 34.5 kV" },
        { label: "Voltaje secundario", value: "120V, 240V, 120/240V" },
        { label: "Frecuencia", value: "60 Hz" },
      ],
    },
    {
      category: "Características Técnicas",
      items: [
        { label: "Tipo de núcleo", value: "Acero silíceo de grano orientado" },
        { label: "Bobinados", value: "Cobre o Aluminio" },
        { label: "Aceite dieléctrico", value: "Mineral Tipo II no-PCB" },
        { label: "Aumento de temperatura", value: "65°C" },
      ],
    },
    {
      category: "Normativas",
      items: [
        { label: "Estándar", value: "ANSI C57.12.00" },
        { label: "Eficiencia", value: "DOE 2016 compliant" },
        { label: "Calidad", value: "ISO 9001:2015" },
        { label: "Certificación", value: "CIDET, UL" },
      ],
    },
  ],
  features: [
    {
      icon: Shield,
      title: "Alta Confiabilidad",
      description:
        "Diseño robusto con protección contra sobretensiones y cortocircuitos",
    },
    {
      icon: Zap,
      title: "Eficiencia Energética",
      description: "Cumple con estándares DOE 2016 para máxima eficiencia",
    },
    {
      icon: Award,
      title: "Calidad Certificada",
      description: "Certificaciones CIDET y UL garantizan máxima calidad",
    },
    {
      icon: CheckCircle,
      title: "Diseño Compacto",
      description: "Optimizado para instalación en espacios reducidos",
    },
  ],
  benefits: [
    "Bajo mantenimiento",
    "Larga vida útil (25+ años)",
    "Resistente a condiciones climáticas adversas",
    "Fácil instalación",
    "Protección integral incluida",
    "Garantía de fabricante",
  ],
};

export default function ProductPage() {
  return (
    <div className="min-h-screen pt-32">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-4">
        <Breadcrumbs
          items={[
            { label: "EMINSA MTN", href: "/mtn" },
            { label: "Productos", href: "/mtn/productos" },
            { label: "Transformador Monofásico Tipo Poste" },
          ]}
        />
      </div>

      {/* Hero Section */}
      <ProductHero
        title={productData.title}
        subtitle={productData.subtitle}
        description={productData.description}
        image={productData.image}
      />

      {/* Features Grid */}
      <ProductFeatures features={productData.features} />

      {/* Specifications */}
      <ProductSpecs specs={productData.specs} benefits={productData.benefits} />

      {/* CTA Section */}
      <ProductCTA productName={productData.title} />

      {/* Downloads Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-eminsa-dark mb-8">
            Recursos Técnicos
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link
              href="#"
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl smooth-transition group text-center"
            >
              <Download className="w-10 h-10 text-eminsa-primary mx-auto mb-3 group-hover:scale-110 smooth-transition" />
              <h3 className="font-bold text-gray-900 mb-2">
                Ficha Técnica
              </h3>
              <p className="text-sm text-gray-600">PDF - 2.5 MB</p>
            </Link>

            <Link
              href="#"
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl smooth-transition group text-center"
            >
              <Download className="w-10 h-10 text-eminsa-primary mx-auto mb-3 group-hover:scale-110 smooth-transition" />
              <h3 className="font-bold text-gray-900 mb-2">
                Manual de Instalación
              </h3>
              <p className="text-sm text-gray-600">PDF - 4.1 MB</p>
            </Link>

            <Link
              href="#"
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl smooth-transition group text-center"
            >
              <Download className="w-10 h-10 text-eminsa-primary mx-auto mb-3 group-hover:scale-110 smooth-transition" />
              <h3 className="font-bold text-gray-900 mb-2">
                Certificados
              </h3>
              <p className="text-sm text-gray-600">ZIP - 1.8 MB</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
