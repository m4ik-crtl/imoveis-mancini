import { ArrowUpDown, MessageCircle, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl, formatCurrency } from '../data/agency';
import { Property, SearchFilters } from '../types/property';
import { PropertyCard } from './PropertyCard';

export type SortOption = 'destaques' | 'menor-preco' | 'maior-preco' | 'maior-area';

interface PropertyCatalogProps {
  properties: Property[];
  allPropertiesCount: number;
  opportunityProperty?: Property;
  filters: SearchFilters;
  sortBy: SortOption;
  favorites: string[];
  onChangeSort: (sort: SortOption) => void;
  onChangeFilters: (next: SearchFilters) => void;
  onResetFilters: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export function PropertyCatalog({
  properties,
  allPropertiesCount,
  opportunityProperty,
  filters,
  sortBy,
  favorites,
  onChangeSort,
  onChangeFilters,
  onResetFilters,
  onToggleFavorite,
  onSelectProperty,
}: PropertyCatalogProps) {
  const hasActiveFilters =
    filters.transaction !== 'todos' ||
    filters.category !== 'todos' ||
    filters.neighborhood !== 'todos' ||
    filters.minBedrooms > 0 ||
    filters.maxPrice > 0 ||
    filters.codeQuery.trim().length > 0;

  const whatsappCustomSearch = buildWhatsAppUrl(
    'Olá! Procurei no site da Imóveis Mancini e gostaria de uma busca personalizada com um corretor.'
  );

  return (
    <section id="imoveis" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Sort Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#B81D24]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Catálogo Atualizado
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#14171F] sm:text-3xl">
              {hasActiveFilters
                ? `Encontramos ${properties.length} ${properties.length === 1 ? 'imóvel' : 'imóveis'}`
                : 'Imóveis em Destaque na Zona Leste'}
            </h2>
            <p className="mt-1 text-sm text-[#5C6270]">
              {hasActiveFilters
                ? `Exibindo resultados filtrados de ${allPropertiesCount} oportunidades verificadas.`
                : 'Seleção de apartamentos, sobrados, casas, terrenos e salas comerciais com documentação verificada.'}
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex flex-wrap items-center gap-2.5">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3DC] bg-white px-3.5 py-2.5 text-xs font-bold text-[#B81D24] transition-colors hover:bg-[#FDF2F2]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Limpar filtros
              </button>
            )}

            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6E3DC] bg-white px-3 py-2">
              <ArrowUpDown className="h-3.5 w-3.5 text-[#6E7583]" />
              <label htmlFor="sort-select" className="sr-only">
                Ordenar imóveis
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => onChangeSort(e.target.value as SortOption)}
                className="bg-transparent text-xs font-bold text-[#14171F] focus:outline-none sm:text-sm"
              >
                <option value="destaques">Mais relevantes</option>
                <option value="menor-preco">Menor valor</option>
                <option value="maior-preco">Maior valor</option>
                <option value="maior-area">Maior área (m²)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills Bar */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { label: 'Todos', patch: { transaction: 'todos' as const, category: 'todos' } },
            { label: 'Venda', patch: { transaction: 'venda' as const, category: 'todos' } },
            { label: 'Locação', patch: { transaction: 'locacao' as const, category: 'todos' } },
            { label: 'Apartamentos', patch: { category: 'Apartamento' } },
            { label: 'Sobrados', patch: { category: 'Sobrado' } },
            { label: 'Casas', patch: { category: 'Casa' } },
            { label: 'Salas Comerciais', patch: { category: 'Sala Comercial' } },
            { label: 'Terrenos', patch: { category: 'Terreno' } },
          ].map((pill) => {
            const isActive =
              (pill.label === 'Todos' &&
                filters.transaction === 'todos' &&
                filters.category === 'todos') ||
              (pill.label === 'Venda' &&
                filters.transaction === 'venda' &&
                filters.category === 'todos') ||
              (pill.label === 'Locação' &&
                filters.transaction === 'locacao' &&
                filters.category === 'todos') ||
              (pill.patch.category &&
                pill.patch.category !== 'todos' &&
                filters.category === pill.patch.category);

            return (
              <button
                key={pill.label}
                type="button"
                onClick={() => onChangeFilters({ ...filters, ...pill.patch })}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-[#14171F] text-white shadow-sm'
                    : 'border border-[#E6E3DC] bg-white text-[#4A505C] hover:border-[#B81D24]/40 hover:text-[#B81D24]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Spotlight Banner (Oportunidade em Destaque — MAG01) when unfiltered */}
        {!hasActiveFilters && opportunityProperty && (
          <div className="mt-7 overflow-hidden rounded-2xl border border-[#E6E3DC] bg-[#14171F] text-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                onClick={() => onSelectProperty(opportunityProperty)}
                className="relative min-h-[220px] cursor-pointer overflow-hidden lg:col-span-5"
              >
                <img
                  src={opportunityProperty.images[0]}
                  alt={opportunityProperty.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#B81D24] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow">
                  <Sparkles className="h-3.5 w-3.5" />
                  Oportunidade da Semana · Cód: {opportunityProperty.code}
                </span>
              </div>

              <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FCA5A5]">
                  {opportunityProperty.neighborhood} · {opportunityProperty.city}/
                  {opportunityProperty.state}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-extrabold text-white sm:text-2xl">
                  {opportunityProperty.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {opportunityProperty.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-white/90">
                  <span className="rounded-lg bg-white/10 px-3 py-1.5">
                    {opportunityProperty.area} m²
                  </span>
                  <span className="rounded-lg bg-white/10 px-3 py-1.5">
                    {opportunityProperty.bedrooms} dormitórios
                  </span>
                  <span className="rounded-lg bg-white/10 px-3 py-1.5">
                    {opportunityProperty.parking} vaga
                  </span>
                  <span className="rounded-lg bg-[#15803D]/30 px-3 py-1.5 text-[#86EFAC]">
                    Aceita Financiamento &amp; FGTS
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                      Valor especial
                    </span>
                    <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                      {formatCurrency(opportunityProperty.price)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProperty(opportunityProperty)}
                      className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#14171F] transition-colors hover:bg-[#F3F1EB]"
                    >
                      Ver Fotos e Detalhes
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Quero saber mais sobre a Oportunidade da Semana Cód. ${opportunityProperty.code} (${opportunityProperty.title}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Agendar Visita
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Property Cards Grid */}
        {properties.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={favorites.includes(property.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectProperty={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D5D0C5] bg-white p-8 text-center sm:p-12">
            <h3 className="font-display text-xl font-bold text-[#14171F]">
              Nenhum imóvel exato encontrado para esse filtro
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#5C6270]">
              Temos imóveis novos entrando toda semana na Zona Leste que ainda não foram publicados.
              Fale com nossa equipe ou limpe os filtros para ver todo o catálogo.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-xl border border-[#E6E3DC] bg-[#F8F7F4] px-5 py-3 text-sm font-bold text-[#14171F] transition-colors hover:bg-[#ECE9E2]"
              >
                Ver todos os imóveis
              </button>
              <a
                href={whatsappCustomSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir busca personalizada no WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
