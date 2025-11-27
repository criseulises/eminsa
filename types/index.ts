export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  specifications?: Record<string, string>;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export interface QuoteFormData extends ContactFormData {
  productCategory?: string;
  productType?: string;
  quantity?: number;
}
