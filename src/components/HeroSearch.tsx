import { useState } from 'react';
import {
  Building2,
  Calculator,
  ChevronDown,
  Hash,
  Home,
  KeyRound,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AGENCY, buildWhatsAppUrl } from '../data/agency';
import { SearchFilters } from '../types/property';

interface HeroSearchProps {
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  totalMatches: number;
  neighborhoods: string[];
  categories: string[];
  onExecuteSearch: () => void;
}

export function HeroSearch({
  filters,
  onChangeFilters,
  totalMatches,
  neighborhoods,
  categories,
  onExecuteSearch,
}: HeroSearchProps) {
  const [searchMode, setSearchMode] = useState<'padrao' | 'codigo'>('padrao');

  const handleTabClick = (tab: 'venda' | 'locacao' | 'codigo') => {
    if (tab === 'codigo') {
      setSearchMode('codigo');
      onChangeFilters({ ...filters, transaction: 'todos' });
    } else {
      setSearchMode('padrao');
      onChangeFilters({ ...filters, transaction: tab, codeQuery: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExecuteSearch();
  };

  const applyQuickPreset = (preset: Partial<SearchFilters>) => {
    setSearchMode('padrao');
    onChangeFilters({
      transaction: 'todos',
      category: 'todos',
      neighborhood: 'todos',
      minBedrooms: 0,
      maxPrice: 0,
      codeQuery: '',
      ...preset,
    });
    onExecuteSearch();
  };

  const whatsappHero = buildWhatsAppUrl(
    'Olá! Gostaria de atendimento personalizado para encontrar um imóvel na Zona Leste com a Imóveis Mancini.'
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#14171F] pb-8 pt-6 text-white sm:pb-11 sm:pt-9 lg:pb-12 lg:pt-10"
    >
      {/* Background Architectural Image with High-Contrast Scrim */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-sp.jpg"
          alt="Vista aérea de imóveis residenciais modernos em São Paulo"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#14171F]/90 via-[#14171F]/80 to-[#14171F]/95" />
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#B81D24]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Heritage + Direct Attendance Strip (Immediately Above the Fold) */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F87171]" />
            <span>Tradição desde 1928 · São Miguel Paulista &amp; Zona Leste</span>
          </div>

          <div className="hidden items-center gap-4 text-xs font-medium text-white/80 md:flex">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#F87171]" />
              Correspondente Caixa
            </span>
            <a
              href={AGENCY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#FCA5A5]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F87171]" />
              Atendimento: <strong>{AGENCY.phoneDisplay}</strong>
            </a>
          </div>
        </div>

        {/* Crisp, High-Impact Headline — Keeps Search Bar Immediately Above the Fold */}
        <div className="max-w-3xl">
          <h1 className="font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[42px]">
            O imóvel que você procura na{' '}
            <span className="text-[#FCA5A5]">Zona Leste</span> está aqui.
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Apartamentos, casas, sobrados, terrenos e salas comerciais com atendimento direto de
            corretores especialistas e financiamento facilitado pela Caixa.
          </p>
        </div>

        {/* MAIN SEARCH MODULE — Centerpiece of the First Screen on Desktop & Mobile */}
        <form
          onSubmit={handleSubmit}
          className="mt-5 rounded-2xl border border-white/15 bg-white p-3 text-[#14171F] shadow-2xl shadow-black/35 sm:mt-6 sm:p-4 lg:p-5"
        >
          {/* Mode / Purpose Tabs */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE9E2] pb-3">
            <div className="inline-flex rounded-xl bg-[#F4F2ED] p-1">
              <button
                type="button"
                onClick={() => handleTabClick('venda')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:px-4 sm:text-sm ${
                  searchMode === 'padrao' && filters.transaction === 'venda'
                    ? 'bg-[#B81D24] text-white shadow-sm'
                    : 'text-[#4A505C] hover:text-[#14171F]'
                }`}
              >
                <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Comprar
              </button>
              <button
                type="button"
                onClick={() => handleTabClick('locacao')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:px-4 sm:text-sm ${
                  searchMode === 'padrao' && filters.transaction === 'locacao'
                    ? 'bg-[#B81D24] text-white shadow-sm'
                    : 'text-[#4A505C] hover:text-[#14171F]'
                }`}
              >
                <KeyRound className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Alugar
              </button>
              <button
                type="button"
                onClick={() => handleTabClick('codigo')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:px-4 sm:text-sm ${
                  searchMode === 'codigo'
                    ? 'bg-[#14171F] text-white shadow-sm'
                    : 'text-[#4A505C] hover:text-[#14171F]'
                }`}
              >
                <Hash className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Código
              </button>
            </div>

            {filters.transaction !== 'todos' && searchMode === 'padrao' && (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, transaction: 'todos' })}
                className="text-xs font-semibold text-[#5C6270] underline-offset-2 hover:text-[#B81D24] hover:underline"
              >
                Ver Venda e Locação
              </button>
            )}
          </div>

          {/* Search Inputs */}
          {searchMode === 'codigo' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-9">
                <label
                  htmlFor="search-code"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5C6270]"
                >
                  Código do imóvel (ex: MAG01, RAK01, RFG02, APO01)
                </label>
                <div className="relative">
                  <Hash className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#868D9B]" />
                  <input
                    id="search-code"
                    type="text"
                    value={filters.codeQuery}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, codeQuery: e.target.value })
                    }
                    placeholder="Digite a referência do imóvel..."
                    className="h-12 w-full rounded-xl border border-[#DFDCD4] bg-[#FAF9F6] pl-10 pr-4 text-sm font-medium text-[#14171F] placeholder:text-[#868D9B] focus:border-[#B81D24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                  />
                </div>
              </div>
              <div className="flex items-end sm:col-span-3">
                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B81D24] px-5 text-sm font-bold text-white shadow-md shadow-[#B81D24]/25 transition-all hover:bg-[#94141A] active:scale-[0.99]"
                >
                  <Search className="h-4 w-4" />
                  Localizar ({totalMatches})
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
              {/* Property Type */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="filter-type"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5C6270]"
                >
                  Tipo de Imóvel
                </label>
                <div className="relative">
                  <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B81D24]" />
                  <select
                    id="filter-type"
                    value={filters.category}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, category: e.target.value })
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-[#DFDCD4] bg-[#FAF9F6] pl-9 pr-9 text-sm font-semibold leading-normal text-[#14171F] focus:border-[#B81D24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                  >
                    <option value="todos">Todos os tipos</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646B78]" />
                </div>
              </div>

              {/* Neighborhood */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="filter-neighborhood"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5C6270]"
                >
                  Bairro / Região
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B81D24]" />
                  <select
                    id="filter-neighborhood"
                    value={filters.neighborhood}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, neighborhood: e.target.value })
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-[#DFDCD4] bg-[#FAF9F6] pl-9 pr-9 text-sm font-semibold leading-normal text-[#14171F] focus:border-[#B81D24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                  >
                    <option value="todos">Todos os bairros</option>
                    {neighborhoods.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646B78]" />
                </div>
              </div>

              {/* Bedrooms */}
              <div className="lg:col-span-2">
                <label
                  htmlFor="filter-bedrooms"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5C6270]"
                >
                  Dormitórios
                </label>
                <div className="relative">
                  <select
                    id="filter-bedrooms"
                    value={filters.minBedrooms}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, minBedrooms: Number(e.target.value) })
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-[#DFDCD4] bg-[#FAF9F6] pl-3.5 pr-9 text-sm font-semibold leading-normal text-[#14171F] focus:border-[#B81D24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                  >
                    <option value={0}>Qualquer</option>
                    <option value={1}>1+ dormitório</option>
                    <option value={2}>2+ dormitórios</option>
                    <option value={3}>3+ dormitórios</option>
                    <option value={4}>4+ dormitórios</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646B78]" />
                </div>
              </div>

              {/* Max Value */}
              <div className="lg:col-span-2">
                <label
                  htmlFor="filter-price"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5C6270]"
                >
                  Valor Máximo
                </label>
                <div className="relative">
                  <select
                    id="filter-price"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, maxPrice: Number(e.target.value) })
                    }
                    className="h-12 w-full appearance-none rounded-xl border border-[#DFDCD4] bg-[#FAF9F6] pl-3.5 pr-9 text-sm font-semibold leading-normal text-[#14171F] focus:border-[#B81D24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                  >
                    <option value={0}>Sem limite</option>
                    {filters.transaction === 'locacao' ? (
                      <>
                        <option value={1500}>Até R$ 1.500/mês</option>
                        <option value={2500}>Até R$ 2.500/mês</option>
                        <option value={4000}>Até R$ 4.000/mês</option>
                      </>
                    ) : (
                      <>
                        <option value={260000}>Até R$ 260 mil</option>
                        <option value={350000}>Até R$ 350 mil</option>
                        <option value={600000}>Até R$ 600 mil</option>
                        <option value={800000}>Até R$ 800 mil</option>
                      </>
                    )}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646B78]" />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-end sm:col-span-2 lg:col-span-2">
                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B81D24] px-4 text-sm font-bold text-white shadow-md shadow-[#B81D24]/25 transition-all hover:bg-[#94141A] active:scale-[0.99]"
                >
                  <Search className="h-4 w-4" />
                  <span>Buscar ({totalMatches})</span>
                </button>
              </div>
            </div>
          )}

          {/* Quick-Filter Chips Inside Search Card */}
          <div className="mt-3.5 flex items-center gap-2 overflow-x-auto pb-0.5 pt-2.5 text-xs border-t border-[#F0EDE6] no-scrollbar">
            <span className="shrink-0 font-semibold text-[#646B78]">Buscas rápidas:</span>
            <button
              type="button"
              onClick={() =>
                applyQuickPreset({ transaction: 'venda', category: 'Apartamento', maxPrice: 320000 })
              }
              className="shrink-0 rounded-full border border-[#E6E3DC] bg-[#FAF9F6] px-3 py-1 font-semibold text-[#2A2D35] transition-colors hover:border-[#B81D24]/40 hover:bg-[#FDF2F2] hover:text-[#B81D24]"
            >
              Apts até R$ 320 mil
            </button>
            <button
              type="button"
              onClick={() => applyQuickPreset({ transaction: 'venda', category: 'Sobrado' })}
              className="shrink-0 rounded-full border border-[#E6E3DC] bg-[#FAF9F6] px-3 py-1 font-semibold text-[#2A2D35] transition-colors hover:border-[#B81D24]/40 hover:bg-[#FDF2F2] hover:text-[#B81D24]"
            >
              Sobrados com garagem
            </button>
            <button
              type="button"
              onClick={() => applyQuickPreset({ transaction: 'locacao' })}
              className="shrink-0 rounded-full border border-[#E6E3DC] bg-[#FAF9F6] px-3 py-1 font-semibold text-[#2A2D35] transition-colors hover:border-[#B81D24]/40 hover:bg-[#FDF2F2] hover:text-[#B81D24]"
            >
              Imóveis para Alugar
            </button>
            <button
              type="button"
              onClick={() => applyQuickPreset({ neighborhood: 'São Miguel Paulista' })}
              className="shrink-0 rounded-full border border-[#E6E3DC] bg-[#FAF9F6] px-3 py-1 font-semibold text-[#2A2D35] transition-colors hover:border-[#B81D24]/40 hover:bg-[#FDF2F2] hover:text-[#B81D24]"
            >
              São Miguel Paulista
            </button>
          </div>
        </form>

        {/* Direct Attendance & Quick Actions Bar — Bringing Customer Support Right Into First Fold */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <a
            href={whatsappHero}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 backdrop-blur-sm transition-all hover:border-[#22C55E]/50 hover:bg-white/[0.13]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#15803D] text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">Atendimento Imediato</p>
                <p className="text-[11px] text-white/70">Fale agora com um corretor</p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#86EFAC] transition-transform group-hover:translate-x-0.5">
              WhatsApp →
            </span>
          </a>

          <a
            href="#financiamento"
            className="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 backdrop-blur-sm transition-all hover:border-[#FCA5A5]/50 hover:bg-white/[0.13]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B81D24] text-white">
                <Calculator className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">Simular Financiamento</p>
                <p className="text-[11px] text-white/70">Correspondente Caixa e bancos</p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#FCA5A5] transition-transform group-hover:translate-x-0.5">
              Calcular →
            </span>
          </a>

          <a
            href="#anuncie"
            className="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/[0.13]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                <KeyRound className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">Anuncie seu Imóvel</p>
                <p className="text-[11px] text-white/70">Venda ou alugue com segurança</p>
              </div>
            </div>
            <span className="text-xs font-bold text-white/90 transition-transform group-hover:translate-x-0.5">
              Cadastrar →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
