import { useNavigate } from "react-router-dom";
import { IoArrowBackOutline, IoBusinessOutline, IoTrendingUpOutline, IoSchoolOutline } from "react-icons/io5";
import { LiaHatCowboySideSolid } from "react-icons/lia";
import { FaHandsHelping, FaTheaterMasks, FaLeaf } from "react-icons/fa";
import { RiMoneyDollarCircleLine, RiGovernmentLine } from "react-icons/ri";
import { BsHouses } from "react-icons/bs";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdHealthAndSafety, MdOutlineSportsVolleyball } from "react-icons/md";
import { PiTrafficSign } from "react-icons/pi";

const relatorios1Semestre = [
  { label: "Gestão de Pessoas", icon: IoBusinessOutline, url: "https://drive.google.com/file/d/11oS41TfbMFlFM1jHRTyl3Q9bef-yyKwk/view" },
  { label: "Agronegócio", icon: LiaHatCowboySideSolid, url: "https://drive.google.com/file/d/1djuNcfBMrHTmxE66NoC2eK4mENFetiPw/view" },
  { label: "Assistência Social", icon: FaHandsHelping, url: "https://drive.google.com/file/d/19qlyl9TXgyKIRAmmQnZRv5R0zEg1hyrr/view" },
  { label: "Cultura", icon: FaTheaterMasks, url: "https://drive.google.com/file/d/113ZcW7pI1ny6TBfJfE1M_KB3OVw7xnr1/view" },
  { label: "Desenv. Econômico", icon: IoTrendingUpOutline, url: "https://drive.google.com/file/d/1O_OnAuFz8Eu24xeEuS9-Um5Cv_bZYGBk/view" },
  { label: "Educação", icon: IoSchoolOutline, url: "https://drive.google.com/file/d/1xjnkp9yW42BysfdXgt34ZXkp4KVwbETj/view" },
  { label: "Finanças", icon: RiMoneyDollarCircleLine, url: "https://drive.google.com/file/d/1cKL3rgVmKm7_y9WGLT_uUo7W0wcdSZSG/view" },
  { label: "Governo", icon: RiGovernmentLine, url: "https://drive.google.com/file/d/1JhFGPQ_Fz9E9SH67QmMhSztJQzPLBxZ8/view" },
  { label: "Habitação", icon: BsHouses, url: "https://drive.google.com/file/d/1vDikUACJ0wR1qy9nwELDync9IC6p-_p9/view" },
  { label: "Infraestrutura", icon: CiDeliveryTruck, url: "https://drive.google.com/file/d/1NKeOep3NfKDEURvSZelteXBvpWVjMHfd/view" },
  { label: "Meio Ambiente", icon: FaLeaf, url: "https://drive.google.com/file/d/148AkIYn0dZrErSLAkmy58rvUF4zgKZNZ/view" },
  { label: "Saúde", icon: MdHealthAndSafety, url: "https://drive.google.com/file/d/1or0uWPDEDqMxfwcVmrliwZvx7hrPey8r/view" },
  { label: "Sejuvel", icon: MdOutlineSportsVolleyball, url: "https://drive.google.com/file/d/1S1RJcyHHct5bt7jueGIYCbbdm1IkS7Jx/view" },
  { label: "Transporte", icon: PiTrafficSign, url: "https://drive.google.com/file/d/1Neyc6foKyrFIpm5E0Fc7--FH9J7DhA5R/view" },
];

const relatorios2Semestre = [
  { label: "Gestão de Pessoas", icon: IoBusinessOutline, url: "https://drive.google.com/file/d/1jEu0QHaeXFmmpA1mK9MvpwzrsYORVNRp/view" },
  { label: "Agronegócio", icon: LiaHatCowboySideSolid, url: "https://drive.google.com/file/d/1E6fZvQXjBe-gvE-HvGvaOmYdYeFxNGKL/view" },
  { label: "Assistência Social", icon: FaHandsHelping, url: "https://drive.google.com/file/d/1E66ALfrHGc_-rk-uQK9GlAy1fgXClEt4/view" },
  { label: "Cultura", icon: FaTheaterMasks, url: "https://drive.google.com/file/d/1rvVumBwkWFhifcE2WI6bxOHNDLxRW0Q-/view" },
  { label: "Desenv. Econômico", icon: IoTrendingUpOutline, url: "https://drive.google.com/file/d/14L6Z5psA2pyGMCFqFrSZpGDFVxYdnkYG/view" },
  { label: "Educação", icon: IoSchoolOutline, url: "https://drive.google.com/file/d/19xxQiYmZ2_EdsiF2-9jWbU0o4mEy5yx9/view" },
  { label: "Finanças", icon: RiMoneyDollarCircleLine, url: "https://drive.google.com/file/d/1HwDsZBb6yVeH3HFEx2BWY-V9DZ444mGr/view" },
  { label: "Governo", icon: RiGovernmentLine, url: "https://drive.google.com/file/d/1GX5-Ar7ZuqReJjSVFbiT2FihAiYEnP8l/view" },
  { label: "Habitação", icon: BsHouses, url: "https://drive.google.com/file/d/1LXelvYlkzl5BOI2FnTyzGLPT8u0YBmHP/view" },
  { label: "Infraestrutura", icon: CiDeliveryTruck, url: "https://drive.google.com/file/d/1SdRQ8T4ox8-J3pznPaj4OtIHap6DhRuf/view" },
  { label: "Meio Ambiente", icon: FaLeaf, url: "https://drive.google.com/file/d/1ugHNwegPhjdHP90ZBCcYe8tOmX3kkDwT/view" },
  { label: "Saúde", icon: MdHealthAndSafety, url: "https://drive.google.com/file/d/1mrXncWueGL94FUas27q44iuBniZ1i2Jf/view" },
  { label: "Sejuvel", icon: MdOutlineSportsVolleyball, url: "https://drive.google.com/file/d/1PXclZzs6eQWv8qJGmhQvhjjKrHJO8sS0/view" },
  { label: "Transporte", icon: PiTrafficSign, url: "https://drive.google.com/file/d/1xyHGuO-3B_KI55SyV2XJ5N2dNN_BeX50/view" },
];

function GrupoRelatorios({ itens }) {
  return (
    <div className="relatorios">
      {itens.map(({ label, icon: Icon, url }) => {
        const isDesabilitado = !url; // Verifica se a URL está vazia

        return (
          <button
            key={label}
            className="botoes_relatorios"
            // Desabilita o botão se não houver URL
            disabled={isDesabilitado} 
            // Aplica opacidade inline apenas se estiver desabilitado
            style={{ 
              opacity: isDesabilitado ? 0.5 : 1, 
              cursor: isDesabilitado ? "not-allowed" : "pointer" 
            }}
            onClick={() => {
              if (url) {
                window.open(url);
              }
            }}
          >
            <Icon className="icones_secretarias" />
            <br />
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default function Relatorios2026() {
  const navigate = useNavigate();

  return (
    <div id="secao-relatorios" className="div_relatorios">

      <button className="botao_voltar" onClick={() => navigate(-1)}>
        <IoArrowBackOutline /> Voltar
      </button>

      <h2>Relatórios 1º Semestre</h2>
      <GrupoRelatorios itens={relatorios1Semestre} />

      <h2>Relatórios 2º Semestre</h2>
      <GrupoRelatorios  itens={relatorios2Semestre} />

    </div>
  );
}