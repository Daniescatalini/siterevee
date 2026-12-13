import fs from "node:fs";
import { journalArticles } from "../src/content/journal.mjs";

const pages = [
  ["/sites/", "0.9"],
  ["/", "1.0"],
  ["/servicos", "0.9"],
  ["/projetos", "0.9"],
  ["/projetos/curvas-e-cachos", "0.8"],
  ["/projetos/estamore", "0.8"],
  ["/cultura", "0.7"],
  ["/sobre", "0.8"],
  ["/revee-brand", "0.9"],
  ["/aplicar", "0.8"],
  ["/projetos/beleza-wellness", "0.7"],
  ["/projetos/zurali", "0.8"],
  ["/projetos/rallen", "0.8"],
  ["/projetos/unare", "0.8"],
  ["/projetos/calari", "0.8"],
  ["/projetos/reuse-vintage", "0.8"],
  ["/projetos/instituto-moda-regenerativa", "0.8"],
  ["/thejournal", "0.8"],
  ["/daniela-escatalini", "0.7"],
  ...journalArticles.map((article) => [`/thejournal/${article.slug}`, "0.7"]),
];

const imageEntries = {
  "/projetos/curvas-e-cachos": [["assets/optimized/curvas-e-cachos/capa.webp", "Monograma sobre o retrato de uma mulher de cachos grisalhos", "Curvas & Cachos — Revee Brand"]],
  "/projetos/estamore": [["assets/optimized/estamore/bolsa.webp", "Bolsa Estamore com estampa floral na porta de um carro vermelho", "Estamore — Revee Brand"]],
  "/projetos/reuse-vintage": [
    ["assets/optimized/reuse-vintage/capa.webp", "Caixa kraft da Reuse Vintage com logotipo branco sobre fundo escuro.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/cartao.webp", "Cartão marrom da Reuse Vintage segurado por uma mão diante de folhas verdes.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/etiqueta.webp", "Etiqueta kraft com assinatura branca da Reuse Vintage sobre tecido claro e madeira.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/papelaria.webp", "Cartões da Reuse Vintage sobre folhas com a frase Peças com passado. Escolhas com propósito.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/editorial.webp", "Peça editorial da Reuse Vintage com fotografia de moda sobre folhas secas.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/embalagem-tecido.webp", "Caixa com assinatura da Reuse Vintage sobre tecido estampado em dourado e azul.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/embalagem-ladrilho.webp", "Caixa kraft da Reuse Vintage sobre piso de ladrilhos verdes e brancos.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/bolsa-porta.webp", "Bolsa de tecido da Reuse Vintage pendurada em uma porta vermelha.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/bolsa-jardim.webp", "Bolsa de tecido da Reuse Vintage sobre uma cerca viva, com céu azul ao fundo.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/cartao-vertical.webp", "Enquadramento vertical do cartão marrom da Reuse Vintage entre folhas.", "Reuse Vintage — Revee Brand"],
    ["assets/optimized/reuse-vintage/papelaria-vertical.webp", "Enquadramento vertical dos cartões em papel kraft da Reuse Vintage sobre folhas.", "Reuse Vintage — Revee Brand"],
  ],
  "/projetos/instituto-moda-regenerativa": [
    ["assets/optimized/instituto-moda-regenerativa/capa.webp", "Cartão do Instituto Moda Regenerativa sobre musgo e folhas.", "Instituto Moda Regenerativa — Revee Brand"],
    ["assets/optimized/instituto-moda-regenerativa/kit-papelaria.webp", "Bolsa de tecido, caderno e caneta com a identidade do Instituto Moda Regenerativa.", "Aplicações da identidade do IMR"],
    ["assets/optimized/instituto-moda-regenerativa/garrafa-e-estojo.webp", "Garrafa de vidro e estojo de tecido com assinaturas do Instituto Moda Regenerativa.", "Identidade visual do IMR aplicada em garrafa e estojo"],
    ["assets/optimized/instituto-moda-regenerativa/bolsa-de-tecido.webp", "Bolsa de tecido do Instituto Moda Regenerativa sobre uma rocha.", "Bolsa de tecido do IMR"],
    ["assets/optimized/instituto-moda-regenerativa/sacola-kraft.webp", "Sacola kraft com o símbolo e a sigla IMR entre folhas verdes.", "Sacola kraft do IMR"],
  ],
  "/projetos/unare": [
    ["assets/optimized/unare/sacola.webp", "Sacola Unare sobre madeira", "Unare — Revee Brand"],
  ],
  "/projetos/beleza-wellness": [
    ["assets/optimized/revee-brand-beleza-wellness-packaging.webp", "Embalagem Beleza Wellness sobre pedra natural", "Beleza Wellness — Revee Brand"],
  ],
  "/projetos/zurali": [
    ["assets/optimized/zurali/editorial.webp", "Aplicação do monograma Zurali em uma imagem editorial de moda feminina — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/cartao.webp", "Assinatura Zurali em duas linhas aplicada a um cartão sobre pedra natural — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/capa.webp", "Caixa Zurali com logotipo branco sobre papel kraft, sob luz natural — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/sacola-clara.webp", "Sacola Zurali com assinatura horizontal, em uma composição de moda em tons claros — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/sacola-escura.webp", "Sacola Zurali com assinatura vertical em uma composição de moda urbana — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/logotipo.webp", "Logotipo principal Zurali em branco sobre fundo marrom escuro — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/assinatura.webp", "Variação do logotipo Zurali em duas linhas sobre fundo claro — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/sistema.webp", "Composição do nome Zurali em quatro lados sobre fundo neutro — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/composicao.webp", "Composição gráfica com o nome Zurali em quatro lados, aplicada a um cartão — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/campanha.webp", "Imagem de campanha Zurali entre materiais naturais e tons neutros — projeto da Revee Brand", "Zurali — Revee Brand"],
    ["assets/optimized/zurali/etiqueta.webp", "Etiqueta clara com a assinatura Zurali em duas linhas sobre fundo preto — projeto da Revee Brand", "Zurali — Revee Brand"],
  ],
  "/projetos/rallen": [
    ["assets/optimized/rallen/painel.webp", "Aplicação de campanha Rallen em um painel urbano com fotografia de moda — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/assinatura.webp", "Cartão vermelho com a assinatura Rallen Store em branco — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/capa.webp", "Três painéis de campanha Rallen em vermelho e branco, com fotografias de moda e monograma — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/conceito.webp", "Monograma Rallen ao lado de uma composição com sandálias vermelhas — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/cartoes.webp", "Cartões Rallen com logotipo e monograma, sob luz e sombras — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/etiqueta-tecido.webp", "Logotipo Rallen em uma etiqueta costurada sobre tecido claro — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/sacola-branca.webp", "Sacola branca Rallen com alças vermelhas sobre uma escadaria — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/relevo.webp", "Cartões vermelhos e claros com logotipo e monograma Rallen em relevo — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/tag.webp", "Tag Rallen com assinatura vertical e fita vermelha — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/sacola-kraft.webp", "Sacola kraft com assinatura Rallen em branco na vertical — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/tags.webp", "Etiquetas Rallen em vermelho e branco aplicadas sobre pedra clara — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/embalagem.webp", "Caixa Rallen em papel kraft sendo segurada pelas mãos — projeto da Revee Brand", "Rallen — Revee Brand"],
    ["assets/optimized/rallen/social.webp", "Aplicações da identidade Rallen em três layouts de stories — projeto da Revee Brand", "Rallen — Revee Brand"],
  ],
  "/projetos/calari": [
    ["assets/optimized/calari/digital.webp", "Aplicação da identidade Calari em um layout de loja digital apresentado em tablet — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/caixas.webp", "Caixas Calari com logotipo, estampa floral e a frase Para vestir o que te faz florescer — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/sacola.webp", "Sacola Calari em tom caramelo com assinatura e ilustrações florais — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/capa.webp", "Universo visual Calari com fotografias de moda, logotipo, monograma e ilustrações florais em tons terrosos — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/moodboard.webp", "Composição Calari com referências de moda, tecidos e cores naturais — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/cartoes.webp", "Cartões Calari em tons claros e terrosos com logotipo e monograma — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/editorial.webp", "Composição editorial Calari com fotografia de moda e assinatura da marca — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/impressos.webp", "Dois impressos Calari com fotografias de moda, logotipo e monograma — projeto da Revee Brand", "Calari — Revee Brand"],
    ["assets/optimized/calari/campanha.webp", "Simulação de campanha Calari em painel urbano com a frase Suavidade que transforma o seu vestir — projeto da Revee Brand", "Calari — Revee Brand"],
  ],

  "/": [
    ["assets/seo/official/revee-brand-consultoria-de-marca.jpg", "Revee Brand, consultoria de marca especializada em branding, identidade visual e sites.", "Revee Brand consultoria de marca"],
  ],
  "/servicos": [
    ["assets/seo/official/revee-brand-site-oficial.jpg", "Revee Brand, consultoria de marca especializada em branding, identidade visual e sites.", "Revee Brand site oficial"],
  ],
  "/projetos": [
    ["assets/seo/official/revee-brand-projetos-de-branding.jpg", "Projetos de branding e identidade visual desenvolvidos pela Revee Brand.", "Revee Brand projetos de branding"],
  ],
  "/sobre": [
    ["assets/seo/official/revee-brand-logo-oficial.jpg", "Identidade oficial da Revee Brand, consultoria de branding e posicionamento de marca.", "Revee Brand logo oficial"],
    ["assets/seo/official/revee-brand-identidade-visual.jpg", "Projeto de identidade visual desenvolvido pela Revee Brand.", "Revee Brand identidade visual"],
  ],
  "/revee-brand": [
    ["assets/seo/official/revee-brand-logo-oficial.jpg", "Logo oficial da Revee Brand, consultoria de branding e posicionamento de marca.", "Logo oficial da Revee Brand"],
    ["assets/seo/official/revee-brand-consultoria-de-marca.jpg", "Revee Brand, consultoria de marca especializada em branding, identidade visual e sites.", "Revee Brand consultoria de marca"],
    ["assets/seo/official/revee-brand-branding-estrategico.jpg", "Projeto de branding estratégico criado pela Revee Brand.", "Revee Brand branding estrategico"],
    ["assets/seo/official/revee-brand-identidade-visual.jpg", "Projeto de identidade visual desenvolvido pela Revee Brand.", "Revee Brand identidade visual"],
    ["assets/seo/official/revee-brand-site-oficial.jpg", "Sites e landing pages com estratégia de marca da Revee Brand.", "Revee Brand site oficial"],
    ["assets/seo/official/revee-brand-projetos-de-branding.jpg", "Projetos de branding e identidade visual desenvolvidos pela Revee Brand.", "Revee Brand projetos de branding"],
  ],
};

const imageXml = (path) => (imageEntries[path] || []).map(([src, caption, title]) => `    <image:image>
      <image:loc>https://reveebrand.com/${src}</image:loc>
      <image:caption>${caption}</image:caption>
      <image:title>${title.replaceAll("&", "&amp;")}</image:title>
    </image:image>`).join("\n");

const today = new Date().toISOString().slice(0, 10);
const urls = pages.map(([path, priority]) => {
  const images = imageXml(path);
  return `  <url>
    <loc>https://reveebrand.com${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>${images ? `\n${images}` : ""}
  </url>`;
}).join("\n");

fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`);
