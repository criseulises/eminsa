import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-eminsa-dark text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Image
              src="https://eminsa.com/wp-content/uploads/2022/05/Eminsa-Logo-50.svg?x54751"
              alt="EMINSA Logo"
              width={150}
              height={50}
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-300 text-sm mb-4">
              Transformando tu energía desde 1973. Soluciones integrales en
              fabricación y mantenimiento de transformadores y sistemas
              eléctricos.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/GrupoEminsa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-eminsa-primary smooth-transition"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/grupo.eminsa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-eminsa-primary smooth-transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/mtn"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  EMINSA MTN
                </Link>
              </li>
              <li>
                <Link
                  href="/rst"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  EMINSA RST
                </Link>
              </li>
              <li>
                <Link
                  href="/eic"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  EMINSA EIC
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/proyectos"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  Proyectos
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Nuestros Servicios</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/servicios/preventivo"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  Preventivo - Predictivo
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/correctivo"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  Correctivo en Campo
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/integral"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  Mantenimiento Integral
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/ingenieria"
                  className="text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  Ingeniería y Proyectos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-eminsa-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">
                  Calle D, Santo Domingo<br />
                  República Dominicana
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-eminsa-accent" />
                <a
                  href="tel:+18095607773"
                  className="text-sm text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  +1 809 560 7773
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-eminsa-accent" />
                <a
                  href="mailto:info@eminsa.com"
                  className="text-sm text-gray-300 hover:text-eminsa-accent smooth-transition"
                >
                  info@eminsa.com
                </a>
              </li>
            </ul>

            <Link
              href="/cotizacion"
              className="mt-4 inline-block px-6 py-2 bg-eminsa-accent text-white rounded-full font-semibold text-sm hover:bg-eminsa-primary smooth-transition"
            >
              Solicitar Cotización
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p className="text-sm text-gray-400">
              © {currentYear} EMINSA. Todos los derechos reservados.
            </p>
            <div className="flex gap-4 text-sm">
              <Link
                href="/privacidad"
                className="text-gray-400 hover:text-eminsa-accent smooth-transition"
              >
                Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-gray-400 hover:text-eminsa-accent smooth-transition"
              >
                Términos
              </Link>
              <Link
                href="/mapa-sitio"
                className="text-gray-400 hover:text-eminsa-accent smooth-transition"
              >
                Mapa del Sitio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
