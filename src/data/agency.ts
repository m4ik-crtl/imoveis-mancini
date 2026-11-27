export const AGENCY = {
  brandName: 'Imóveis Mancini',
  subtitle: 'Consultoria Imobiliária',
  legalName: 'Empresa Brasileira de Terrenos Ltda.',
  foundedYear: 1928,
  creci: 'CRECI-SP 23.308-J',
  tagline: 'O imóvel que você procura está aqui!',
  phoneDisplay: '(11) 2031-0840',
  phoneHref: 'tel:+551120310840',
  whatsappNumber: '551120310840',
  email: 'contato@imoveismancini.com.br',
  streetAddress: 'Rua Amadeu Gamberini, 244',
  neighborhood: 'São Miguel Paulista',
  cityState: 'São Paulo - SP',
  zipCode: '08010-110',
  fullAddress: 'Rua Amadeu Gamberini, 244 — São Miguel Paulista, São Paulo - SP — CEP 08010-110',
  hours: 'Seg a Sex: 9h às 18h · Sáb: 9h às 13h',
  social: {
    instagram: 'https://www.instagram.com/imoveismancini/',
    facebook: 'https://www.facebook.com/ImoveisMancini',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Amadeu+Gamberini+244+Sao+Miguel+Paulista+Sao+Paulo+SP',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${AGENCY.whatsappNumber}&text=${encodeURIComponent(message)}`;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}
