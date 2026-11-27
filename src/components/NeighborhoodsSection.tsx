import { ArrowRight, MapPin } from 'lucide-react';
import { NEIGHBORHOODS } from '../data/properties';

interface NeighborhoodsSectionProps {
  onSelectNeighborhood: (neighborhood: string) => void;
}

export function NeighborhoodsSection({ onSelectNeighborhood }: NeighborhoodsSectionProps) {
  return (
    <section id="bairros" className="border-y border-[#E6E3DC] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#B81D24]">
              <MapPin className="h-3.5 w-3.5" />
              Especialistas na Zona Leste
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#14171F] sm:text-3xl">
              Explore os bairros mais procurados
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#5C6270]">
              Clique em um bairro para filtrar instantaneamente as oportunidades disponíveis em São
              Miguel Paulista, Itaim Paulista, Cangaíba, Vila Jacuí e região.
            </p>
          </div>
          <span className="text-xs font-bold text-[#5C6270]">
            Atuação em mais de 50 bairros de SP e Alto Tietê
          </span>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NEIGHBORHOODS.map((bairro) => (
            <button
              key={bairro.name}
              type="button"
              onClick={() => onSelectNeighborhood(bairro.name)}
              className="group relative flex h-48 flex-col justify-end overflow-hidden rounded-2xl bg-[#14171F] p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={bairro.image}
                alt={`Imóveis em ${bairro.name}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14171F]/95 via-[#14171F]/45 to-black/15" />

              <div className="relative z-10">
                <span className="inline-block rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                  {bairro.region}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                  {bairro.name}
                </h3>
                <p className="mt-0.5 text-xs text-white/75 line-clamp-1">{bairro.highlight}</p>

                <div className="mt-2.5 flex items-center justify-between text-xs font-bold text-[#FCA5A5]">
                  <span>Ver oportunidades</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
