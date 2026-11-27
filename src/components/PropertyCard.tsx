import {
  Bath,
  BedDouble,
  Car,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, formatCurrency } from '../data/agency';
import { Property } from '../types/property';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
}: PropertyCardProps) {
  const isRent = property.transaction === 'locacao';

  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Vi no site da Imóveis Mancini o imóvel Cód. ${property.code} (${property.category} em ${property.neighborhood} — ${formatCurrency(property.price)}${isRent ? '/mês' : ''}) e gostaria de mais informações.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6E3DC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D5D0C5] hover:shadow-xl hover:shadow-black/[0.06]">
      {/* Image Header */}
      <div
        onClick={() => onSelectProperty(property)}
        className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#14171F]"
      >
        <img
          src={property.images[0]}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm ${
                isRent ? 'bg-[#14171F]/90 backdrop-blur-sm' : 'bg-[#B81D24]'
              }`}
            >
              {isRent ? 'Locação' : 'Venda'}
            </span>
            {property.tag && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-[11px] font-bold text-[#14171F] shadow-sm backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-[#B81D24]" />
                {property.tag}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(property.id);
            }}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-all ${
              isFavorite
                ? 'bg-[#B81D24] text-white shadow-md'
                : 'bg-white/90 text-[#2A2D35] hover:bg-white hover:text-[#B81D24]'
            }`}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Overlay Code & Category */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
          <span className="rounded-md bg-black/55 px-2 py-0.5 font-semibold backdrop-blur-sm">
            {property.category}
          </span>
          <span className="rounded-md bg-black/55 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide backdrop-blur-sm">
            Cód: {property.code}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B81D24]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {property.neighborhood} · {property.city}/{property.state}
          </span>
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelectProperty(property)}
          className="mt-1.5 cursor-pointer font-display text-[16px] font-bold leading-snug text-[#14171F] transition-colors group-hover:text-[#B81D24] line-clamp-2"
        >
          {property.title}
        </h3>

        {/* Clean Portuguese Description */}
        <p className="mt-2 text-xs leading-relaxed text-[#5C6270] line-clamp-2">
          {property.shortDescription}
        </p>

        {/* Specs Bar */}
        <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl bg-[#F8F7F4] p-2.5 text-center">
          <div className="flex flex-col items-center justify-center">
            <Maximize2 className="h-3.5 w-3.5 text-[#787F8D]" />
            <span className="mt-1 text-xs font-bold text-[#14171F]">{property.area} m²</span>
          </div>
          <div className="flex flex-col items-center justify-center border-l border-[#E6E3DC]">
            <BedDouble className="h-3.5 w-3.5 text-[#787F8D]" />
            <span className="mt-1 text-xs font-bold text-[#14171F]">
              {property.bedrooms > 0 ? `${property.bedrooms} dorm` : '—'}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center border-l border-[#E6E3DC]">
            <Bath className="h-3.5 w-3.5 text-[#787F8D]" />
            <span className="mt-1 text-xs font-bold text-[#14171F]">
              {property.bathrooms > 0 ? `${property.bathrooms} banh` : '—'}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center border-l border-[#E6E3DC]">
            <Car className="h-3.5 w-3.5 text-[#787F8D]" />
            <span className="mt-1 text-xs font-bold text-[#14171F]">
              {property.parking > 0 ? `${property.parking} vag` : '—'}
            </span>
          </div>
        </div>

        {/* Price + Actions */}
        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-2 border-t border-[#F0EDE6] pt-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E7583]">
                {isRent ? 'Aluguel mensal' : 'Valor de venda'}
              </p>
              <p className="font-display text-xl font-extrabold tracking-tight text-[#14171F]">
                {formatCurrency(property.price)}
                {isRent && <span className="text-xs font-semibold text-[#6E7583]">/mês</span>}
              </p>
              {(property.condoFee || property.acceptsFinancing) && (
                <p className="mt-0.5 text-[11px] font-medium text-[#5C6270]">
                  {property.condoFee
                    ? `Cond. ${formatCurrency(property.condoFee)}`
                    : property.acceptsFinancing
                      ? 'Aceita Financiamento'
                      : ''}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15803D]/10 text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
                title="Falar sobre este imóvel no WhatsApp"
                aria-label={`Conversar no WhatsApp sobre o imóvel ${property.code}`}
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onSelectProperty(property)}
                className="h-10 rounded-xl bg-[#14171F] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#B81D24]"
              >
                Ver detalhes
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
