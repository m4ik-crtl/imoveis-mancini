import { useEffect, useState } from 'react';
import { Building, Calculator, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, formatCurrency } from '../data/agency';

interface FinancingSimulatorProps {
  initialPropertyValue?: number;
}

const BANK_PRESETS = [
  { name: 'Caixa — MCMV', rate: 8.16, note: 'Faixas elegíveis + FGTS' },
  { name: 'Caixa — SBPE', rate: 9.99, note: 'Correspondente Autorizado' },
  { name: 'Banco do Brasil', rate: 10.45, note: 'Taxas competitivas' },
  { name: 'Itaú / Santander', rate: 10.89, note: 'Aprovação ágil' },
];

export function FinancingSimulator({ initialPropertyValue }: FinancingSimulatorProps) {
  const [propertyValue, setPropertyValue] = useState(310000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [years, setYears] = useState(30);
  const [annualRate, setAnnualRate] = useState(9.99);
  const [system, setSystem] = useState<'SAC' | 'PRICE'>('SAC');

  useEffect(() => {
    if (initialPropertyValue && initialPropertyValue >= 120000) {
      setPropertyValue(Math.min(initialPropertyValue, 1500000));
    }
  }, [initialPropertyValue]);

  const downPayment = Math.round((propertyValue * downPaymentPercent) / 100);
  const financedAmount = Math.max(propertyValue - downPayment, 0);
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;

  let firstInstallment = 0;
  let lastInstallment = 0;

  if (financedAmount > 0 && months > 0) {
    if (system === 'SAC') {
      const amortization = financedAmount / months;
      firstInstallment = amortization + financedAmount * monthlyRate;
      lastInstallment = amortization + amortization * monthlyRate;
    } else {
      const factor = (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      firstInstallment = financedAmount * factor;
      lastInstallment = firstInstallment;
    }
  }

  const recommendedIncome = Math.round(firstInstallment / 0.3);

  const whatsappSimulation = buildWhatsAppUrl(
    `Olá! Fiz uma simulação no site da Imóveis Mancini (Correspondente Caixa):
• Valor do imóvel: ${formatCurrency(propertyValue)}
• Entrada (${downPaymentPercent}%): ${formatCurrency(downPayment)}
• Financiamento (${system}, ${years} anos): ${formatCurrency(financedAmount)}
• 1ª parcela estimada: ${formatCurrency(Math.round(firstInstallment))}
Gostaria de validar meu crédito!`
  );

  return (
    <section id="financiamento" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#E6E3DC] bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#B81D24]">
                <Building className="h-3.5 w-3.5" />
                Correspondente Bancário Caixa · Análise Sem Burocracia
              </div>

              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#14171F] sm:text-3xl">
                Simule seu financiamento imobiliário na hora
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6270]">
                Cuidamos de toda a aprovação de crédito, uso do FGTS e documentação cartorária sem
                você precisar enfrentar filas em agências.
              </p>

              {/* Bank Rate Presets */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5C6270]">
                  Escolha uma linha de referência:
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {BANK_PRESETS.map((preset) => {
                    const active = Math.abs(annualRate - preset.rate) < 0.01;
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => setAnnualRate(preset.rate)}
                        className={`rounded-xl border p-2.5 text-left transition-all ${
                          active
                            ? 'border-[#B81D24] bg-[#FDF2F2] text-[#B81D24]'
                            : 'border-[#E6E3DC] bg-[#FAF9F6] text-[#2A2D35] hover:border-[#B81D24]/40'
                        }`}
                      >
                        <p className="text-xs font-bold leading-tight">{preset.name}</p>
                        <p className="mt-1 text-[11px] opacity-80">{preset.rate}% a.a.</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sliders */}
              <div className="mt-6 space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <label htmlFor="sim-value" className="font-semibold text-[#2A2D35]">
                      Valor do imóvel
                    </label>
                    <span className="font-display text-base font-extrabold text-[#14171F]">
                      {formatCurrency(propertyValue)}
                    </span>
                  </div>
                  <input
                    id="sim-value"
                    type="range"
                    min={150000}
                    max={1500000}
                    step={10000}
                    value={propertyValue}
                    onChange={(e) => setPropertyValue(Number(e.target.value))}
                    className="mancini-range"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#787F8D]">
                    <span>R$ 150 mil</span>
                    <span>R$ 1,5 milhão</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <label htmlFor="sim-down" className="font-semibold text-[#2A2D35]">
                        Entrada + FGTS ({downPaymentPercent}%)
                      </label>
                      <span className="font-bold text-[#14171F]">
                        {formatCurrency(downPayment)}
                      </span>
                    </div>
                    <input
                      id="sim-down"
                      type="range"
                      min={10}
                      max={70}
                      step={5}
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="mancini-range"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <label htmlFor="sim-years" className="font-semibold text-[#2A2D35]">
                        Prazo
                      </label>
                      <span className="font-bold text-[#14171F]">{years} anos</span>
                    </div>
                    <input
                      id="sim-years"
                      type="range"
                      min={5}
                      max={35}
                      step={5}
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="mancini-range"
                    />
                  </div>
                </div>

                {/* System toggle */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5C6270]">
                    Tabela de amortização:
                  </span>
                  <div className="inline-flex rounded-xl bg-[#F4F2ED] p-1">
                    {(['SAC', 'PRICE'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSystem(tab)}
                        className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
                          system === tab
                            ? 'bg-[#14171F] text-white shadow-sm'
                            : 'text-[#5C6270] hover:text-[#14171F]'
                        }`}
                      >
                        {tab === 'SAC' ? 'SAC (Decrescente)' : 'Price (Fixa)'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Results Summary */}
            <div className="flex flex-col justify-between bg-[#14171F] p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FCA5A5]">
                  <Calculator className="h-4 w-4" />
                  Resultado Estimado ({system})
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <p className="text-xs font-medium text-white/70">
                    {system === 'SAC' ? '1ª parcela estimada' : 'Parcela fixa estimada'}
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {formatCurrency(Math.round(firstInstallment))}
                    <span className="text-sm font-medium text-white/60">/mês</span>
                  </p>
                  {system === 'SAC' && (
                    <p className="mt-2 text-xs text-[#86EFAC]">
                      Última parcela cai para aprox. {formatCurrency(Math.round(lastInstallment))}
                      /mês
                    </p>
                  )}
                </div>

                <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-white/70">Valor financiado</dt>
                    <dd className="font-bold text-white">{formatCurrency(financedAmount)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-white/70">Entrada estimada</dt>
                    <dd className="font-bold text-white">{formatCurrency(downPayment)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-white/70">Taxa de referência</dt>
                    <dd className="font-bold text-white">{annualRate.toFixed(2)}% a.a.</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-white/70">Renda familiar recomendada</dt>
                    <dd className="font-bold text-[#FCA5A5]">
                      {formatCurrency(recommendedIncome)}/mês
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2 text-xs text-white/75">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86EFAC]" />
                    Composição de renda com até 2 compradores
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86EFAC]" />
                    Uso de FGTS acompanhado pela equipe Mancini
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#86EFAC]" />
                    Aprovação oficial via Correspondente Caixa
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                <a
                  href={whatsappSimulation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Aprovar crédito com Correspondente
                </a>
                <p className="mt-2.5 text-center text-[11px] text-white/50">
                  Valores meramente estimativos, sujeitos à análise de crédito e regras vigentes do
                  banco escolhido.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
