"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import Navigation from "./Navigation";

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Inicializar el estado de scroll
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // En páginas que no son home, siempre mostrar con fondo blanco
  const shouldShowWhiteBg = !isHomePage || isScrolled;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 smooth-transition",
        shouldShowWhiteBg
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      )}
    >
      {/* Top Bar - Información de contacto - Solo visible en home */}
      <div
        className={cn(
          "bg-eminsa-primary text-white text-sm smooth-transition",
          !isHomePage || isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-auto py-2"
        )}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:+18095607773" className="flex items-center gap-1 hover:text-eminsa-accent smooth-transition">
              <Phone className="w-3 h-3" />
              +1 809 560 7773
            </a>
            <a href="mailto:info@eminsa.com" className="flex items-center gap-1 hover:text-eminsa-accent smooth-transition">
              <Mail className="w-3 h-3" />
              info@eminsa.com
            </a>
          </div>
          <div className="hidden md:block">
            <p className="text-xs">
              <strong>Transformando tu energía DESDE 1973</strong>
            </p>
          </div>
          <Link
            href="/contacto"
            className="bg-white text-eminsa-primary px-3 py-1 rounded text-xs font-semibold hover:bg-gray-100 smooth-transition"
          >
            Agenda Una Cita
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://eminsa.com/wp-content/uploads/2022/05/Eminsa-Logo-50.svg?x54751"
              alt="EMINSA Logo"
              width={150}
              height={50}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <Navigation className="hidden lg:flex" isScrolled={shouldShowWhiteBg} />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg",
              shouldShowWhiteBg
                ? "text-eminsa-primary hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            )}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <Navigation
            className="flex-col"
            onItemClick={() => setIsMobileMenuOpen(false)}
          />
        </div>
      )}
    </header>
  );
}
