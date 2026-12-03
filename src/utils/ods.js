// Lista oficial dos ODS e leitura do campo de ODS vinculados.

export const NOMES_ODS = {
  1: "Erradicação da Pobreza",
  2: "Fome Zero e Agricultura Sustentável",
  3: "Saúde e Bem-Estar",
  4: "Educação de Qualidade",
  5: "Igualdade de Gênero",
  6: "Água Potável e Saneamento",
  7: "Energia Limpa e Acessível",
  8: "Trabalho Decente e Crescimento Econômico",
  9: "Indústria, Inovação e Infraestrutura",
  10: "Redução das Desigualdades",
  11: "Cidades e Comunidades Sustentáveis",
  12: "Consumo e Produção Responsáveis",
  13: "Ação Contra a Mudança Global do Clima",
  14: "Vida na Água",
  15: "Vida Terrestre",
  16: "Paz, Justiça e Instituições Eficazes",
  17: "Parcerias e Meios de Implementação",
};

// Extrai os números de ODS (1 a 17), sem repetir, na ordem em que aparecem.
export function numerosOds(valor) {
  const s = String(valor ?? "");
  let encontrados = [...s.matchAll(/ODS\s*(\d{1,2})/gi)].map((m) => Number(m[1]));
  if (!encontrados.length && /^[\d\s,;/e-]+$/i.test(s.trim())) {
    encontrados = [...s.matchAll(/\d{1,2}/g)].map((m) => Number(m[0]));
  }
  return [...new Set(encontrados)].filter((n) => n >= 1 && n <= 17);
}
