import {
  Award,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { AGENCY, buildWhatsAppUrl } from '../data/agency';

export function AboutHeritage() {
  const currentYear = new Date().getFullYear();
  const yearsOfHistory = Math.max(currentYear - AGENCY.foundedYear, 98);

  const whatsappContact = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a Imóveis Mancini sobre atendimento ou agendar uma visita ao escritório.'
  );

  return (
    <section id="sobre" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heritage Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6E3DC] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#B81D24]">
                <Award className="h-3.5 w-3.5" />
                Nossa História · Fundada em {AGENCY.foundedYear}
              </div>

              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#14171F] sm:text-3xl">
                Quase um século construindo histórias na Zona Leste de São Paulo
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#4A505C]">
                A <strong>{AGENCY.legalName}</strong> iniciou suas atividades em{' '}
                <strong>1928</strong>, construindo sua trajetória no mercado imobiliário paulistano
                de forma sólida, confiável e duradoura. Atuando sob o nome{' '}
                <strong>Imóveis Mancini</strong> ({AGENCY.creci}), unimos tradição familiar com
                atendimento ágil, transparente e personalizado.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#4A505C]">
                Ética profissional, segurança jurídica e proximidade real com cada cliente são os
                pilares que nos tornaram referência em São Miguel Paulista e em toda a Zona Leste.
                Venha fazer parte desta família você também.
              </p>
            </div>

            {/* Authority Metrics */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#ECE9E2] pt-6 sm:grid-cols-4">
              <div className="rounded-2xl bg-[#F8F7F4] p-3.5">
                <p className="font-display text-2xl font-extrabold text-[#B81D24]">
                  +{yearsOfHistory}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#4A505C]">Anos de história</p>
              </div>
              <div className="rounded-2xl bg-[#F8F7F4] p-3.5">
                <p className="font-display text-2xl font-extrabold text-[#14171F]">1928</p>
                <p className="mt-0.5 text-xs font-semibold text-[#4A505C]">Ano de fundação</p>
              </div>
              <div className="rounded-2xl bg-[#F8F7F4] p-3.5">
                <p className="font-display text-2xl font-extrabold text-[#14171F]">50+</p>
                <p className="mt-0.5 text-xs font-semibold text-[#4A505C]">Bairros atendidos</p>
              </div>
              <div className="rounded-2xl bg-[#F8F7F4] p-3.5">
                <p className="font-display text-lg font-extrabold text-[#14171F] sm:text-xl">
                  Caixa
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#4A505C]">
                  Correspondente oficial
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Location Card */}
          <div
            id="contato"
            className="flex flex-col justify-between rounded-3xl bg-[#14171F] p-6 text-white shadow-lg sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FCA5A5]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Visite Nosso Escritório
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                Atendimento em São Miguel Paulista
              </h3>
              <p className="mt-1.5 text-sm text-white/70">
                Fale diretamente com nossa equipe por telefone, WhatsApp ou tome um café conosco.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FCA5A5]" />
                  <div>
                    <p className="text-sm font-bold text-white">{AGENCY.streetAddress}</p>
                    <p className="text-xs text-white/70">
                      {AGENCY.neighborhood}, {AGENCY.cityState} · CEP {AGENCY.zipCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#FCA5A5]" />
                  <a
                    href={AGENCY.phoneHref}
                    className="text-sm font-bold text-white transition-colors hover:text-[#FCA5A5]"
                  >
                    {AGENCY.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#FCA5A5]" />
                  <a
                    href={`mailto:${AGENCY.email}`}
                    className="text-sm font-medium text-white/90 transition-colors hover:text-[#FCA5A5]"
                  >
                    {AGENCY.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#FCA5A5]" />
                  <p className="text-xs font-medium text-white/80">{AGENCY.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-2.5 border-t border-white/10 pt-5">
              <a
                href={whatsappContact}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                Chamar no WhatsApp
              </a>
              <a
                href={AGENCY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Abrir rota no Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
