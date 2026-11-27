import { useEffect, useState } from 'react';
import { Heart, MessageCircle, Phone, Search } from 'lucide-react';
import { AGENCY, buildWhatsAppUrl } from '../data/agency';

interface MobileBottomBarProps {
  favoriteCount: number;
  onOpenFavorites: () => void;
}

export function MobileBottomBar({ favoriteCount, onOpenFavorites }: MobileBottomBarProps) {
  const [showDesktopFloat, setShowDesktopFloat] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowDesktopFloat(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappFloat = buildWhatsAppUrl(
    'Olá! Estou no site da Imóveis Mancini e gostaria de falar com um corretor.'
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button — fades in after scrolling past hero CTAs */}
      <a
        href={whatsappFloat}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#15803D] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#15803D]/30 transition-all duration-300 hover:scale-[1.03] hover:bg-[#166534] md:inline-flex ${
          showDesktopFloat
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        aria-label="Conversar no WhatsApp com a Imóveis Mancini"
      >
        <MessageCircle className="h-5 w-5" />
        <span>Falar no WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E6E3DC] bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_24px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-4 gap-1.5">
          <a
            href="#inicio"
            className="flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-bold text-[#2A2D35] active:bg-[#F4F2ED]"
          >
            <Search className="h-4 w-4 text-[#B81D24]" />
            <span className="mt-0.5">Buscar</span>
          </a>

          <button
            type="button"
            onClick={onOpenFavorites}
            className="relative flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-bold text-[#2A2D35] active:bg-[#F4F2ED]"
          >
            <Heart
              className={`h-4 w-4 ${favoriteCount > 0 ? 'fill-[#B81D24] text-[#B81D24]' : 'text-[#5C6270]'}`}
            />
            <span className="mt-0.5">
              Salvos{favoriteCount > 0 ? ` (${favoriteCount})` : ''}
            </span>
          </button>

          <a
            href={AGENCY.phoneHref}
            className="flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-bold text-[#2A2D35] active:bg-[#F4F2ED]"
          >
            <Phone className="h-4 w-4 text-[#14171F]" />
            <span className="mt-0.5">Ligar</span>
          </a>

          <a
            href={whatsappFloat}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center rounded-xl bg-[#15803D] py-1.5 text-[11px] font-bold text-white shadow-sm active:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="mt-0.5">WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
