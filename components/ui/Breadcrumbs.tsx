import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-2 text-sm py-4">
      <Link
        href="/"
        className="flex items-center gap-1 text-gray-600 hover:text-eminsa-primary smooth-transition"
      >
        <Home className="w-4 h-4" />
        <span>Inicio</span>
      </Link>

      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-gray-400" />
          {item.href ? (
            <Link
              href={item.href}
              className="text-gray-600 hover:text-eminsa-primary smooth-transition"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-eminsa-primary font-medium">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}
