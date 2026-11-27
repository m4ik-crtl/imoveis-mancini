# Imóveis Mancini — Portal Imobiliário (Redesign Comercial)

Projeto moderno, responsivo (**Web & Mobile**) e otimizado para conversão de leads para a **Imóveis Mancini — Consultoria Imobiliária** (Empresa Brasileira de Terrenos Ltda. · Desde 1928 · CRECI-SP 23.308-J), em São Miguel Paulista — São Paulo/SP.

## Principais Melhorias em Relação ao Site Atual

1. **Cabeçalho compacto e primeira dobra resolvida (Desktop e Mobile):**
   - No site atual, a logo ocupa `746×582 px` (~612 px de altura), empurrando busca e imóveis para fora da primeira tela.
   - Agora o cabeçalho fixo ocupa apenas **68 px no desktop** e **62 px no mobile**, colocando **busca inteligente, atendimento direto via WhatsApp/telefone e atalhos rápidos** visíveis imediatamente ao abrir o site.
2. **Busca instantânea e catálogo moderno:**
   - Filtros por finalidade (`Comprar`, `Alugar`), busca por **Código** (`MAG01`, `RAK01`, `RFG02`, `APO01`, etc.), tipo, bairro, dormitórios e faixa de valor.
   - Cards com especificações completas (`m²`, dormitórios, banheiros, vagas), descrições limpas (sem erros de codificação HTML), modal com galeria de fotos e link direto para WhatsApp já preenchido com o código do imóvel.
3. **Simulador de Financiamento + Correspondente Caixa:**
   - Substitui páginas vazias e links obsoletos (como HSBC) por um simulador interativo SAC/Price com envio da simulação em 1 clique para o WhatsApp da equipe.
4. **Experiência Mobile-First:**
   - Barra fixa inferior no celular (`Buscar`, `Salvos`, `Ligar`, `WhatsApp`), favoritos persistidos em `localStorage`, zero rolagem horizontal e formulários prontos para **Netlify Forms**.

## Como Rodar Localmente

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
```

## Publicação no GitHub e Netlify

1. Inicialize o repositório Git e envie para o GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: novo portal Imoveis Mancini"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/imoveis-mancini.git
   git push -u origin main
   ```
2. No **Netlify**, clique em **Add new site → Import an existing project → GitHub** e selecione o repositório.
3. As configurações de build (`npm run build`, diretório `dist`), redirecionamento SPA e cabeçalhos de segurança/cache já estão configuradas no arquivo [`netlify.toml`](./netlify.toml).
