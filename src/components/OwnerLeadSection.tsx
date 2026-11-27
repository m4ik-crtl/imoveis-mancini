import { useState } from 'react';
import { CheckCircle2, FileCheck2, KeyRound, MessageCircle, Send, TrendingUp } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agency';

export function OwnerLeadSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    finalidade: 'Venda',
    tipo: 'Apartamento',
    bairro: '',
    valor: '',
    descricao: '',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const encoded = new URLSearchParams({
        'form-name': 'anuncie-imovel',
        ...formData,
      }).toString();

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });
    } catch {
      // Local dev fallback — still displays confirmation & WhatsApp handoff
    }
    setSubmitted(true);
  };

  const whatsappSummary = buildWhatsAppUrl(
    `Olá! Quero anunciar meu imóvel com a Imóveis Mancini:
• Nome: ${formData.nome || 'Proprietário'}
• Finalidade: ${formData.finalidade}
• Tipo: ${formData.tipo}
• Bairro: ${formData.bairro || 'Zona Leste'}
• Valor pretendido: ${formData.valor || 'A avaliar'}
• Detalhes: ${formData.descricao || 'Gostaria de uma avaliação.'}`
  );

  return (
    <section id="anuncie" className="border-t border-[#E6E3DC] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Pitch */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold text-[#B81D24]">
              <KeyRound className="h-3.5 w-3.5" />
              Para Proprietários
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#14171F] sm:text-3xl">
              Quer vender ou alugar seu imóvel com segurança e agilidade?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6270]">
              Cadastre seu imóvel na Imóveis Mancini e conte com quase um século de credibilidade na
              Zona Leste para fechar o melhor negócio sem dor de cabeça.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#B81D24]">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#14171F]">
                    Avaliação realista de mercado
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C6270]">
                    Conhecemos cada rua de São Miguel Paulista e região para precificar com
                    assertividade e vender mais rápido.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#B81D24]">
                  <FileCheck2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#14171F]">
                    Assessoria contratual e financeira completa
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C6270]">
                    Análise documental, contratos seguros e financiamento direto via Correspondente
                    Caixa para acelerar o recebimento.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E6E3DC] bg-[#F8F7F4] p-5 sm:p-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#15803D]/15 text-[#15803D]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-[#14171F]">
                    Cadastro recebido com sucesso!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#5C6270]">
                    Um especialista da Imóveis Mancini entrará em contato em breve. Se preferir
                    agilizar o atendimento agora mesmo, envie os dados direto no WhatsApp:
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappSummary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enviar também no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-xl border border-[#E6E3DC] bg-white px-5 py-3 text-sm font-bold text-[#14171F]"
                    >
                      Cadastrar outro imóvel
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  name="anuncie-imovel"
                  method="POST"
                  data-netlify="true"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <input type="hidden" name="form-name" value="anuncie-imovel" />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-name"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        Seu nome *
                      </label>
                      <input
                        id="owner-name"
                        name="nome"
                        type="text"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Ex: Carlos Silva"
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3.5 text-sm text-[#14171F] focus:border-[#B81D24] focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-phone"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        WhatsApp ou Telefone *
                      </label>
                      <input
                        id="owner-phone"
                        name="telefone"
                        type="tel"
                        required
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder="(11) 99999-9999"
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3.5 text-sm text-[#14171F] focus:border-[#B81D24] focus:outline-none focus:ring-2 focus:ring-[#B81D24]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="owner-purpose"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        Finalidade
                      </label>
                      <select
                        id="owner-purpose"
                        name="finalidade"
                        value={formData.finalidade}
                        onChange={(e) => setFormData({ ...formData, finalidade: e.target.value })}
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3 text-sm font-medium text-[#14171F] focus:border-[#B81D24] focus:outline-none"
                      >
                        <option value="Venda">Vender</option>
                        <option value="Locação">Alugar</option>
                        <option value="Venda ou Locação">Vender ou Alugar</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="owner-type"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        Tipo do imóvel
                      </label>
                      <select
                        id="owner-type"
                        name="tipo"
                        value={formData.tipo}
                        onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3 text-sm font-medium text-[#14171F] focus:border-[#B81D24] focus:outline-none"
                      >
                        <option value="Apartamento">Apartamento</option>
                        <option value="Casa">Casa</option>
                        <option value="Sobrado">Sobrado</option>
                        <option value="Terreno">Terreno</option>
                        <option value="Sala Comercial">Sala / Salão Comercial</option>
                        <option value="Galpão">Galpão</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="owner-neighborhood"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        Bairro *
                      </label>
                      <input
                        id="owner-neighborhood"
                        name="bairro"
                        type="text"
                        required
                        value={formData.bairro}
                        onChange={(e) => setFormData({ ...formData, bairro: e.target.value })}
                        placeholder="Ex: São Miguel Paulista"
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3.5 text-sm text-[#14171F] focus:border-[#B81D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-email"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        E-mail
                      </label>
                      <input
                        id="owner-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="voce@email.com"
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3.5 text-sm text-[#14171F] focus:border-[#B81D24] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="owner-value"
                        className="mb-1 block text-xs font-bold text-[#2A2D35]"
                      >
                        Valor pretendido (opcional)
                      </label>
                      <input
                        id="owner-value"
                        name="valor"
                        type="text"
                        value={formData.valor}
                        onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                        placeholder="Ex: R$ 450.000 ou A avaliar"
                        className="h-11 w-full rounded-xl border border-[#DFDCD4] bg-white px-3.5 text-sm text-[#14171F] focus:border-[#B81D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="owner-desc"
                      className="mb-1 block text-xs font-bold text-[#2A2D35]"
                    >
                      Detalhes do imóvel (quartos, vagas, metragem...)
                    </label>
                    <textarea
                      id="owner-desc"
                      name="descricao"
                      rows={3}
                      value={formData.descricao}
                      onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                      placeholder="Conte um pouco sobre o seu imóvel..."
                      className="w-full rounded-xl border border-[#DFDCD4] bg-white p-3.5 text-sm text-[#14171F] focus:border-[#B81D24] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B81D24] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#B81D24]/20 transition-all hover:bg-[#94141A]"
                    >
                      <Send className="h-4 w-4" />
                      Solicitar Avaliação Gratuita
                    </button>
                    <a
                      href={whatsappSummary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#15803D]/25 bg-[#15803D]/10 px-5 py-3.5 text-sm font-bold text-[#15803D] transition-colors hover:bg-[#15803D] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Via WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
