"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send } from "lucide-react";

const quoteSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(8, "Teléfono inválido"),
  company: z.string().optional(),
  productCategory: z.string().min(1, "Seleccione una categoría"),
  productType: z.string().optional(),
  quantity: z.string().optional(),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function QuoteForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
  });

  const onSubmit = async (data: QuoteFormData) => {
    // Aquí iría la lógica para enviar el formulario
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert("¡Cotización enviada! Nos contactaremos pronto.");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
    >
      <div className="grid md:grid-cols-2 gap-6">
        {/* Nombre */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre completo *
          </label>
          <input
            {...register("name")}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
            placeholder="Juan Pérez"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email *
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
            placeholder="juan@ejemplo.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Teléfono */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Teléfono *
          </label>
          <input
            {...register("phone")}
            type="tel"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
            placeholder="+506 2222-2222"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>

        {/* Empresa */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Empresa
          </label>
          <input
            {...register("company")}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
            placeholder="Nombre de la empresa"
          />
        </div>

        {/* Categoría de Producto */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Categoría de Producto *
          </label>
          <select
            {...register("productCategory")}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
          >
            <option value="">Seleccione...</option>
            <option value="transformadores">Transformadores</option>
            <option value="cables">Cables</option>
            <option value="distribucion">Distribución MT/BT</option>
            <option value="servicios">Servicios</option>
            <option value="otros">Otros</option>
          </select>
          {errors.productCategory && (
            <p className="text-red-500 text-sm mt-1">
              {errors.productCategory.message}
            </p>
          )}
        </div>

        {/* Tipo de Producto */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tipo de Producto
          </label>
          <input
            {...register("productType")}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
            placeholder="Ej: Transformador monofásico"
          />
        </div>

        {/* Cantidad */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Cantidad estimada
          </label>
          <input
            {...register("quantity")}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition"
            placeholder="Ej: 5 unidades"
          />
        </div>

        {/* Mensaje */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Mensaje *
          </label>
          <textarea
            {...register("message")}
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eminsa-primary focus:border-transparent outline-none smooth-transition resize-none"
            placeholder="Describa sus necesidades o requisitos específicos..."
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-eminsa-primary hover:bg-eminsa-secondary text-white px-8 py-4 rounded-full font-bold text-lg smooth-transition shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            "Enviando..."
          ) : (
            <>
              Enviar Cotización
              <Send className="w-5 h-5" />
            </>
          )}
        </button>
        <p className="text-sm text-gray-500 text-center mt-4">
          * Campos obligatorios
        </p>
      </div>
    </form>
  );
}
