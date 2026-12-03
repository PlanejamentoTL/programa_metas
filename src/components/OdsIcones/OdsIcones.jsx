// Mostra os ícones dos ODS vinculados a partir do texto gravado.
// Formato encontrado nos dados: "ODS 3: Saúde e Bem-Estar\nODS 10: Redução..." (separados
// por quebra de linha, vírgula ou espaço). Também aceita só números ("3, 10").
// Se nada for reconhecido, mostra o texto original para não perder informação.
import { NOMES_ODS, numerosOds } from "../../utils/ods";
import "./OdsIcones.css";

// Imagens em src/assets/ods (ex.: 01_1.png, 03_0.png): número do ODS -> URL.
const arquivos = import.meta.glob("../../assets/ods/*.png", { eager: true, query: "?url", import: "default" });
const IMAGENS = {};
for (const [caminho, url] of Object.entries(arquivos)) {
  const n = Number(caminho.split("/").pop().match(/^(\d{1,2})/)?.[1]);
  if (n) IMAGENS[n] = url;
}

export default function OdsIcones({ valor, tamanho = 48 }) {
  const numeros = numerosOds(valor).filter((n) => IMAGENS[n]);
  if (!numeros.length) {
    const texto = String(valor ?? "").trim();
    return <span>{texto || "—"}</span>;
  }
  return (
    <span className="ods-icones">
      {numeros.map((n) => {
        const nome = `ODS ${n}: ${NOMES_ODS[n]}`;
        return (
          <img
            key={n}
            src={IMAGENS[n]}
            alt={nome}
            title={nome}
            width={tamanho}
            height={tamanho}
            loading="lazy"
            className="ods-icone"
          />
        );
      })}
    </span>
  );
}
