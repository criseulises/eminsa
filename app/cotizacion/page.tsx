import Breadcrumbs from "@/components/ui/Breadcrumbs";
import QuoteForm from "@/components/forms/QuoteForm";
import { FileText, Clock, CheckCircle } from "lucide-react";

const benefits = [
  {
    icon: FileText,
    title: "Cotización Detallada",
    description: "Reciba una cotización completa y transparente",
  },
  {
    icon: Clock,
    title: "Respuesta Rápida",
    description: "Le respondemos en menos de 24 horas",
  },
  {
    icon: CheckCircle,
    title: "Sin Compromiso",
    description: "Cotización gratuita y sin obligación",
  },
];

export default function CotizacionPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[{ label: "Solicitar Cotización" }]} />

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-eminsa-dark mb-4">
              Solicitar Cotización
            </h1>
            <p className="text-xl text-gray-600">
              Complete el formulario y nuestro equipo le contactará con una
              propuesta personalizada
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-eminsa-primary/5 rounded-xl p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-eminsa-primary/10 rounded-full mb-4">
                  <benefit.icon className="w-6 h-6 text-eminsa-primary" />
                </div>
                <h3 className="font-bold text-eminsa-dark mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>

          <QuoteForm />
        </div>
      </div>
    </div>
  );
}
