import { Heart, MessageCircle, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatCurrency } from '../data/agency';
import { Property } from '../types/property';

interface FavoritesDrawerProps {
  open: boolean;
  properties: Property[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export function FavoritesDrawer({
  open,
  properties,
  onClose,
  onRemove,
  onSelectProperty,
}: FavoritesDrawerProps) {
  if (!open) return null;

  const listSummary = properties
    .map(
      (p) =>
        `• Cód. ${p.code}: ${p.category} em ${p.neighborhood} (${formatCurrency(p.price)}${p.transaction === 'locacao' ? '/mês' : ''})`
    )
    .join('\n');

  const whatsappFavorites = buildWhatsAppUrl(
    `Olá! Selecionei estes imóveis favoritos no site da Imóveis Mancini e gostaria de informações:\n${listSummary}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Imóveis favoritos"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6E3DC] px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-[#B81D24] text-[#B81D24]" />
            <h2 className="font-display text-lg font-extrabold text-[#14171F]">
              Meus Favoritos ({properties.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F2ED] text-[#14171F] hover:bg-[#E6E3DC]"
            aria-label="Fechar favoritos"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {properties.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F7F4] text-[#868D9B]">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#14171F]">
                Nenhum imóvel salvo ainda
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#5C6270]">
                Toque no coração em qualquer imóvel do catálogo para montar sua lista e enviar tudo
                de uma vez para um corretor.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="flex gap-3 rounded-2xl border border-[#E6E3DC] bg-[#FAF9F6] p-3"
                >
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    onClick={() => {
                      onSelectProperty(property);
                      onClose();
                    }}
                    className="h-20 w-24 shrink-0 cursor-pointer rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#B81D24]">
                          Cód: {property.code}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemove(property.id)}
                          className="text-[#868D9B] transition-colors hover:text-[#B81D24]"
                          aria-label={`Remover ${property.code} dos favoritos`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p
                        onClick={() => {
                          onSelectProperty(property);
                          onClose();
                        }}
                        className="mt-0.5 cursor-pointer truncate text-sm font-bold text-[#14171F] hover:text-[#B81D24]"
                      >
                        {property.category} · {property.neighborhood}
                      </p>
                    </div>
                    <p className="font-display text-sm font-extrabold text-[#14171F]">
                      {formatCurrency(property.price)}
                      {property.transaction === 'locacao' && (
                        <span className="text-xs font-normal text-[#646B78]">/mês</span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {properties.length > 0 && (
          <div className="border-t border-[#E6E3DC] p-5">
            <a
              href={whatsappFavorites}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar lista ({properties.length}) no WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
