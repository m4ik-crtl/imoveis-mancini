import { useState } from 'react';
import { Heart, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AGENCY, buildWhatsAppUrl } from '../data/agency';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  favoriteCount: number;
  onOpenFavorites: () => void;
  onQuickFilterTransaction: (transaction: 'venda' | 'locacao') => void;
}

export function Header({
  favoriteCount,
  onOpenFavorites,
  onQuickFilterTransaction,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappDirect = buildWhatsAppUrl(
    'Olá! Vim pelo site da Imóveis Mancini e gostaria de falar com um corretor.'
  );

  const handleNavTransaction = (transaction: 'venda' | 'locacao') => {
    onQuickFilterTransaction(transaction);
    setMobileMenuOpen(false);
    const el = document.getElementById('imoveis');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E3DC]/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[62px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-[68px] sm:px-6 lg:px-8">
        {/* Compact Brand Mark — replaces the old 582px oversized header logo */}
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          <button
            type="button"
            onClick={() => handleNavTransaction('venda')}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#2A2D35] transition-colors hover:bg-[#F5F3EE] hover:text-[#B81D24]"
          >
            Comprar
          </button>
          <button
            type="button"
            onClick={() => handleNavTransaction('locacao')}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#2A2D35] transition-colors hover:bg-[#F5F3EE] hover:text-[#B81D24]"
          >
            Alugar
          </button>
          <a
            href="#bairros"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#2A2D35] transition-colors hover:bg-[#F5F3EE] hover:text-[#B81D24]"
          >
            Bairros
          </a>
          <a
            href="#financiamento"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#2A2D35] transition-colors hover:bg-[#F5F3EE] hover:text-[#B81D24]"
          >
            Financiamento
          </a>
          <a
            href="#anuncie"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#2A2D35] transition-colors hover:bg-[#F5F3EE] hover:text-[#B81D24]"
          >
            Anuncie
          </a>
          <a
            href="#sobre"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#2A2D35] transition-colors hover:bg-[#F5F3EE] hover:text-[#B81D24]"
          >
            Sobre
          </a>
        </nav>

        {/* Right Attendance & Conversion Actions */}
        <div className="flex items-center gap-2">
          {/* Favorites */}
          <button
            type="button"
            onClick={onOpenFavorites}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E3DC] bg-white text-[#2A2D35] transition-colors hover:border-[#B81D24]/40 hover:text-[#B81D24]"
            aria-label={`Ver imóveis favoritos (${favoriteCount})`}
            title="Imóveis favoritos"
          >
            <Heart className={`h-[18px] w-[18px] ${favoriteCount > 0 ? 'fill-[#B81D24] text-[#B81D24]' : ''}`} />
            {favoriteCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B81D24] px-1 text-[10px] font-bold text-white shadow-sm">
                {favoriteCount}
              </span>
            )}
          </button>

          {/* Direct Phone — visible on md+ */}
          <a
            href={AGENCY.phoneHref}
            className="hidden items-center gap-1.5 rounded-xl border border-[#E6E3DC] bg-[#F8F7F4] px-3 py-2 text-sm font-semibold text-[#14171F] transition-colors hover:border-[#B81D24]/30 hover:bg-[#FDF2F2] hover:text-[#B81D24] md:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#B81D24]" />
            <span>{AGENCY.phoneDisplay}</span>
          </a>

          {/* Primary WhatsApp CTA — always visible */}
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#166534] hover:shadow active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E3DC] bg-white text-[#14171F] lg:hidden"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E6E3DC] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavTransaction('venda')}
              className="rounded-xl px-3.5 py-2.5 text-left text-[15px] font-semibold text-[#14171F] hover:bg-[#F8F7F4]"
            >
              Comprar Imóvel
            </button>
            <button
              type="button"
              onClick={() => handleNavTransaction('locacao')}
              className="rounded-xl px-3.5 py-2.5 text-left text-[15px] font-semibold text-[#14171F] hover:bg-[#F8F7F4]"
            >
              Alugar Imóvel
            </button>
            <a
              href="#bairros"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#14171F] hover:bg-[#F8F7F4]"
            >
              Bairros da Zona Leste
            </a>
            <a
              href="#financiamento"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#14171F] hover:bg-[#F8F7F4]"
            >
              Simulador de Financiamento
            </a>
            <a
              href="#anuncie"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#14171F] hover:bg-[#F8F7F4]"
            >
              Vender ou Alugar meu Imóvel
            </a>
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold text-[#14171F] hover:bg-[#F8F7F4]"
            >
              Sobre a Imóveis Mancini
            </a>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E6E3DC] pt-4">
            <a
              href={AGENCY.phoneHref}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#E6E3DC] bg-[#F8F7F4] py-2.5 text-sm font-semibold text-[#14171F]"
            >
              <Phone className="h-4 w-4 text-[#B81D24]" />
              Ligar Agora
            </a>
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#15803D] py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-[#646B78]">
            {AGENCY.streetAddress} · {AGENCY.neighborhood} · {AGENCY.creci}
          </p>
        </div>
      )}
    </header>
  );
}
