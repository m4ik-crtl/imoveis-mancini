import { useEffect, useState } from 'react';
import {
  Bath,
  BedDouble,
  Calculator,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { AGENCY, buildWhatsAppUrl, formatCurrency } from '../data/agency';
import { Property } from '../types/property';

interface PropertyModalProps {
  property: Property | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onSimulateProperty: (price: number) => void;
}

export function PropertyModal({
  property,
  isFavorite,
  onToggleFavorite,
  onClose,
  onSimulateProperty,
}: PropertyModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [property, onClose]);

  if (!property) return null;

  const isRent = property.transaction === 'locacao';
  const totalImages = property.images.length;

  // Quick monthly installment estimate for purchase (20% down, 30 yrs, ~9.9% a.a.)
  const estimatedInstallment = !isRent
    ? Math.round((property.price * 0.8 * (0.00825 / (1 - Math.pow(1 + 0.00825, -360)))))
    : 0;

  const whatsappInquiry = buildWhatsAppUrl(
    `Olá! Gostaria de agendar uma visita ou receber mais detalhes sobre o imóvel Cód. ${property.code} — ${property.title} (${formatCurrency(property.price)}${isRent ? '/mês' : ''}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E6E3DC] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2">
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase text-white ${
                isRent ? 'bg-[#14171F]' : 'bg-[#B81D24]'
              }`}
            >
              {isRent ? 'Locação' : 'Venda'}
            </span>
            <span className="font-mono text-xs font-bold text-[#5C6270]">
              Cód: {property.code}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(property.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                isFavorite
                  ? 'border-[#B81D24] bg-[#FDF2F2] text-[#B81D24]'
                  : 'border-[#E6E3DC] text-[#2A2D35] hover:border-[#B81D24]/40'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Salvo' : 'Favoritar'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F2ED] text-[#14171F] transition-colors hover:bg-[#E6E3DC]"
              aria-label="Fechar detalhes"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="relative aspect-[16/10] w-full bg-[#14171F] sm:aspect-[16/9]">
          <img
            src={property.images[activeImage]}
            alt={`${property.title} — foto ${activeImage + 1}`}
            className="h-full w-full object-cover"
          />

          {totalImages > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveImage((prev) => (prev - 1 + totalImages) % totalImages)}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((prev) => (prev + 1) % totalImages)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                aria-label="Próxima foto"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur-sm">
                {property.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeImage ? 'w-6 bg-white' : 'w-2 bg-white/50'
                    }`}
                    aria-label={`Ir para foto ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Details Body */}
        <div className="p-5 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#B81D24]">
                <MapPin className="h-4 w-4" />
                <span>
                  {property.neighborhood} · {property.city} - {property.state}
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#14171F]">
                {property.title}
              </h2>
            </div>

            <div className="rounded-2xl border border-[#E6E3DC] bg-[#F8F7F4] px-5 py-3.5 lg:min-w-[230px] lg:text-right">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#646B78]">
                {isRent ? 'Valor do aluguel' : 'Valor de venda'}
              </p>
              <p className="font-display text-2xl font-extrabold text-[#14171F]">
                {formatCurrency(property.price)}
                {isRent && <span className="text-sm font-semibold text-[#646B78]">/mês</span>}
              </p>
              <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-[#5C6270] lg:justify-end">
                {property.condoFee && <span>Cond.: {formatCurrency(property.condoFee)}</span>}
                {property.iptu && <span>IPTU: {formatCurrency(property.iptu)}/mês</span>}
              </div>
            </div>
          </div>

          {/* Key Specs */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="flex items-center gap-3 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] p-3">
              <Maximize2 className="h-5 w-5 text-[#B81D24]" />
              <div>
                <p className="text-[11px] font-semibold text-[#6E7583]">Área</p>
                <p className="text-sm font-bold text-[#14171F]">{property.area} m²</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] p-3">
              <BedDouble className="h-5 w-5 text-[#B81D24]" />
              <div>
                <p className="text-[11px] font-semibold text-[#6E7583]">Dormitórios</p>
                <p className="text-sm font-bold text-[#14171F]">
                  {property.bedrooms > 0
                    ? `${property.bedrooms}${property.suites ? ` (${property.suites} suíte${property.suites > 1 ? 's' : ''})` : ''}`
                    : 'Não se aplica'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] p-3">
              <Bath className="h-5 w-5 text-[#B81D24]" />
              <div>
                <p className="text-[11px] font-semibold text-[#6E7583]">Banheiros</p>
                <p className="text-sm font-bold text-[#14171F]">
                  {property.bathrooms > 0 ? property.bathrooms : 'Não se aplica'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] p-3">
              <Car className="h-5 w-5 text-[#B81D24]" />
              <div>
                <p className="text-[11px] font-semibold text-[#6E7583]">Vagas</p>
                <p className="text-sm font-bold text-[#14171F]">
                  {property.parking > 0 ? `${property.parking} vaga${property.parking > 1 ? 's' : ''}` : 'Sem vaga'}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="font-display text-base font-bold text-[#14171F]">Sobre este imóvel</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A505C]">
              {property.fullDescription}
            </p>
          </div>

          {/* Highlights */}
          <div className="mt-5">
            <h3 className="font-display text-base font-bold text-[#14171F]">Diferenciais</h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {property.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-[#2A2D35]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Financing Banner for Sale Properties */}
          {!isRent && property.acceptsFinancing && (
            <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#B81D24]/20 bg-[#FDF2F2] p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B81D24] text-white">
                  <Calculator className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B81D24]">
                    Estimativa de Financiamento Caixa
                  </p>
                  <p className="text-sm text-[#2A2D35]">
                    Parcelas a partir de aprox.{' '}
                    <strong>{formatCurrency(estimatedInstallment)}/mês</strong> (com 20% de entrada).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSimulateProperty(property.price);
                  onClose();
                }}
                className="shrink-0 rounded-xl bg-[#B81D24] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#94141A]"
              >
                Simular parcelas
              </button>
            </div>
          )}

          {/* Primary Conversion Actions */}
          <div className="mt-7 flex flex-col gap-3 border-t border-[#E6E3DC] pt-5 sm:flex-row">
            <a
              href={whatsappInquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#166534]"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp sobre Cód. {property.code}
            </a>
            <a
              href={AGENCY.phoneHref}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#E6E3DC] bg-[#F8F7F4] px-6 py-3.5 text-sm font-bold text-[#14171F] transition-colors hover:bg-[#ECE9E2]"
            >
              <Phone className="h-4 w-4 text-[#B81D24]" />
              Ligar {AGENCY.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
