"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

const navigationItems: NavItem[] = [
  {
    label: "EMINSA MTN",
    href: "/mtn",
    children: [
      { label: "Productos", href: "/mtn/productos" },
      { label: "Normativa", href: "/mtn/normativa" },
      { label: "Certificaciones", href: "/mtn/certificaciones" },
      { label: "Recursos", href: "/mtn/recursos" },
    ],
  },
  {
    label: "EMINSA RST",
    href: "/rst",
    children: [
      { label: "Productos", href: "/rst/productos" },
      { label: "Servicios", href: "/rst/servicios" },
      { label: "Recursos", href: "/rst/recursos" },
    ],
  },
  {
    label: "EMINSA EIC",
    href: "/eic",
    children: [
      { label: "Productos", href: "/eic/productos" },
      { label: "Marcas", href: "/eic/marcas" },
      { label: "Recursos", href: "/eic/recursos" },
    ],
  },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Preventivo - Predictivo", href: "/servicios/preventivo" },
      { label: "Correctivo en Campo", href: "/servicios/correctivo" },
      { label: "Mantenimiento Integral", href: "/servicios/integral" },
      { label: "Ingeniería y Proyectos", href: "/servicios/ingenieria" },
    ],
  },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Noticias", href: "/noticias" },
  { label: "Contactos", href: "/contactos" },
];

interface NavigationProps {
  className?: string;
  onItemClick?: () => void;
  isScrolled?: boolean;
}

export default function Navigation({ className, onItemClick, isScrolled = true }: NavigationProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleMouseEnter = (label: string) => {
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav className={cn("flex items-center gap-1", className)}>
      {navigationItems.map((item) => (
        <div
          key={item.label}
          className="relative group"
          onMouseEnter={() => item.children && handleMouseEnter(item.label)}
          onMouseLeave={handleMouseLeave}
        >
          <Link
            href={item.href}
            onClick={onItemClick}
            className={cn(
              "flex items-center gap-1 px-4 py-2 text-sm font-medium smooth-transition rounded-lg",
              isScrolled
                ? "text-gray-700 hover:text-eminsa-primary hover:bg-gray-50"
                : "text-white hover:text-eminsa-accent hover:bg-white/10"
            )}
          >
            {item.label}
            {item.children && (
              <ChevronDown
                className={cn(
                  "w-4 h-4 smooth-transition",
                  activeDropdown === item.label && "rotate-180"
                )}
              />
            )}
          </Link>

          {/* Dropdown Menu */}
          {item.children && (
            <div
              className={cn(
                "absolute left-0 top-full mt-1 w-56",
                "bg-white rounded-lg shadow-xl border border-gray-100",
                "opacity-0 invisible group-hover:opacity-100 group-hover:visible",
                "smooth-transition transform origin-top",
                "lg:absolute lg:block",
                activeDropdown === item.label
                  ? "scale-100"
                  : "scale-95 lg:scale-100"
              )}
            >
              <div className="py-2">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={onItemClick}
                    className={cn(
                      "block px-4 py-2 text-sm text-gray-700",
                      "hover:bg-eminsa-primary/10 hover:text-eminsa-primary",
                      "smooth-transition"
                    )}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* CTA Button */}
      <Link
        href="/cotizacion"
        onClick={onItemClick}
        className={cn(
          "ml-4 px-6 py-2 bg-eminsa-primary text-white",
          "rounded-full font-semibold text-sm",
          "hover:bg-eminsa-secondary smooth-transition",
          "shadow-md hover:shadow-lg"
        )}
      >
        Solicitar Cotización
      </Link>
    </nav>
  );
}
