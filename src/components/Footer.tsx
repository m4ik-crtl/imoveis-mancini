import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AGENCY, buildWhatsAppUrl } from '../data/agency';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectNeighborhood: (neighborhood: string) => void;
}

export function Footer({ onSelectNeighborhood }: FooterProps) {
  const whatsappFooter = buildWhatsAppUrl(
    'Olá! Vim pelo site da Imóveis Mancini e gostaria de atendimento.'
  );

  const quickBairros = [
    'São Miguel Paulista',
    'Vila Jacuí',
    'Itaim Paulista',
    'Cangaíba',
    'Vila Rosária',
    'Jardim Aricanduva',
  ];

  return (
    <footer className="border-t border-white/10 bg-[#14171F] pb-24 pt-12 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo theme="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {AGENCY.legalName} — atuando no mercado imobiliário de São Paulo desde{' '}
              {AGENCY.foundedYear} com ética, transparência e atendimento personalizado.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={AGENCY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Imóveis Mancini"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-[#B81D24] hover:bg-[#B81D24] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={AGENCY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da Imóveis Mancini"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-[#B81D24] hover:bg-[#B81D24] hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={whatsappFooter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Imóveis Mancini"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-[#15803D] hover:bg-[#15803D] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#inicio" className="transition-colors hover:text-[#FCA5A5]">
                  Buscar Imóveis
                </a>
              </li>
              <li>
                <a href="#imoveis" className="transition-colors hover:text-[#FCA5A5]">
                  Destaques
                </a>
              </li>
              <li>
                <a href="#financiamento" className="transition-colors hover:text-[#FCA5A5]">
                  Simulador Caixa
                </a>
              </li>
              <li>
                <a href="#anuncie" className="transition-colors hover:text-[#FCA5A5]">
                  Anuncie seu Imóvel
                </a>
              </li>
              <li>
                <a href="#sobre" className="transition-colors hover:text-[#FCA5A5]">
                  Sobre Nós
                </a>
              </li>
            </ul>
          </div>

          {/* Bairros */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Bairros em Destaque
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm text-white/80">
              {quickBairros.map((bairro) => (
                <li key={bairro}>
                  <button
                    type="button"
                    onClick={() => onSelectNeighborhood(bairro)}
                    className="text-left transition-colors hover:text-[#FCA5A5]"
                  >
                    {bairro}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Contato &amp; Sede
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA5A5]" />
                <span>
                  {AGENCY.streetAddress}, {AGENCY.neighborhood} — {AGENCY.cityState} · CEP{' '}
                  {AGENCY.zipCode}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                <a href={AGENCY.phoneHref} className="font-semibold text-white hover:text-[#FCA5A5]">
                  {AGENCY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FCA5A5]" />
                <a href={`mailto:${AGENCY.email}`} className="hover:text-[#FCA5A5]">
                  {AGENCY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {AGENCY.brandName} ({AGENCY.legalName}) · {AGENCY.creci}.
            Todos os direitos reservados.
          </p>
          <p>São Miguel Paulista · Zona Leste · São Paulo/SP</p>
        </div>
      </div>
    </footer>
  );
}
