export type TransactionType = 'venda' | 'locacao';

export type PropertyCategory =
  | 'Apartamento'
  | 'Casa'
  | 'Sobrado'
  | 'Sobrado em Condomínio'
  | 'Sala Comercial'
  | 'Terreno';

export interface Property {
  id: string;
  code: string;
  title: string;
  transaction: TransactionType;
  category: PropertyCategory;
  neighborhood: string;
  city: string;
  state: string;
  price: number;
  condoFee?: number;
  iptu?: number;
  area: number;
  bedrooms: number;
  suites?: number;
  bathrooms: number;
  parking: number;
  featured?: boolean;
  opportunity?: boolean;
  acceptsFinancing?: boolean;
  acceptsFgts?: boolean;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  images: string[];
  tag?: string;
}

export interface SearchFilters {
  transaction: 'todos' | TransactionType;
  category: string;
  neighborhood: string;
  minBedrooms: number;
  maxPrice: number;
  codeQuery: string;
}

export interface NeighborhoodInfo {
  name: string;
  region: string;
  count: number;
  highlight: string;
  image: string;
}
