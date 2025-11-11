import { useEffect, useMemo, useState } from "react";

const slides = [
  {
    title: "Integra??o entre Judici?rio e Advocacia com IA",
    bullets: [
      "Panorama: do volume processual ? decis?o orientada por dados",
      "Objetivo: celeridade, qualidade e acesso ? justi?a",
      "Princ?pios: ?tica, transpar?ncia e responsabilidade algor?tmica"
    ]
  },
  {
    title: "Casos de Uso ? Judici?rio",
    bullets: [
      "Triagem inteligente de peti??es e classifica??o de temas",
      "An?lise de precedentes e sugest?o de minutas",
      "Detec??o de duplicidades, lit?gios repetitivos e fraudes",
      "Assistentes para atendimento ao cidad?o (chatbots seguros)"
    ]
  },
  {
    title: "Casos de Uso ? Advocacia",
    bullets: [
      "Pesquisa jurisprudencial com linguagem natural",
      "Gera??o de pe?as com revis?o humana e fontes citadas",
      "An?lise de risco, probabilidade de ?xito e acordos",
      "Gest?o de prazos, intima??es e tarefas com automa??o"
    ]
  },
  {
    title: "Integra??es T?cnicas",
    bullets: [
      "APIs dos tribunais e rob?s RPA quando APIs n?o existirem",
      "Camada de seguran?a: OIDC, OAuth2, mTLS e registro de auditoria",
      "Padr?es de dados: CNJ, PJe, e outros esquemas interoper?veis",
      "Observabilidade: logs, m?tricas e tracing fim?a?fim"
    ]
  },
  {
    title: "Arquitetura de Refer?ncia",
    bullets: [
      "Captura de dados (APIs/ETL) ? Lake ? Features ? Modelos",
      "Servi?os de IA (LLMs, classifica??o, NER) via gateways seguros",
      "Aplica??es web (advogados/servidores) com controle de acesso",
      "Ciclo MLOps: versionamento, monitoramento e retraining"
    ]
  },
  {
    title: "Governan?a e Conformidade",
    bullets: [
      "LGPD: base legal, minimiza??o e anonimiza??o",
      "Explainability: relat?rios de impacto e trilhas de decis?o",
      "Human?in?the?loop: revis?o obrigat?ria em decis?es sens?veis",
      "Gest?o de vieses e avalia??o cont?nua de modelos"
    ]
  },
  {
    title: "Resultados Esperados",
    bullets: [
      "Redu??o de backlog e tempos de tramita??o",
      "Melhoria na uniformiza??o de entendimentos",
      "Aumento da previsibilidade e qualidade de pe?as",
      "Transpar?ncia e presta??o de contas refor?adas"
    ]
  },
  {
    title: "Plano de Ado??o em 6 Etapas",
    bullets: [
      "1) Descoberta: mapa de processos e dados",
      "2) Viabilidade: riscos, base legal e ROI",
      "3) Pilotos controlados com m?tricas claras",
      "4) Escala com MLOps e gest?o de mudan?as",
      "5) Seguran?a e governan?a desde o design",
      "6) Educa??o cont?nua para todos os atores"
    ]
  },
  {
    title: "Boas Pr?ticas",
    bullets: [
      "Dados de qualidade > modelo mais complexo",
      "N?o substituir, mas ampliar o julgamento humano",
      "M?tricas alinhadas a valor p?blico e ?tica",
      "Interoperabilidade e padr?es abertos"
    ]
  },
  {
    title: "Pr?ximos Passos",
    bullets: [
      "Formar comit? conjunto (Judici?rio/Ordem/Academia)",
      "Escolher 2?3 casos de alto impacto",
      "Definir indicadores, salvaguardas e auditoria",
      "Comunicar resultados com transpar?ncia"
    ]
  }
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const max = slides.length - 1;
  const go = (delta) => setIndex((i) => Math.min(max, Math.max(0, i + delta)));
  const atStart = index === 0;
  const atEnd = index === max;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "l") go(1);
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "h") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const progress = useMemo(() => Math.round(((index + 1) / slides.length) * 100), [index]);

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <div className="logo" />
          <div>
            <div className="title">IA no Ecossistema da Justi?a</div>
            <div className="subtitle">Integra??o entre Poder Judici?rio e Advocacia</div>
          </div>
        </div>
        <div className="controls">
          <button className="button" onClick={() => go(-1)} disabled={atStart}>? Anterior</button>
          <button className="button" onClick={() => go(1)} disabled={atEnd}>Pr?ximo ?</button>
        </div>
      </header>

      <div className="grid">
        <section className="card">
          <h1 className="h1">{slides[index].title}</h1>
          <p className="p">Use <span className="kbd">?</span>/<span className="kbd">?</span> para navegar ({index + 1}/{slides.length} ? {progress}%).</p>
          <div className="slide-wrapper">
            <ul>
              {slides[index].bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card half">
          <h2 className="h2">Benef?cios</h2>
          <ul>
            <li><span className="badge">Celeridade</span> automa??o de tarefas repetitivas</li>
            <li><span className="badge">Qualidade</span> apoio a decis?es e pe?as</li>
            <li><span className="badge">Transpar?ncia</span> trilhas de auditoria e explicabilidade</li>
          </ul>
        </section>

        <section className="card half">
          <h2 className="h2">Riscos & Mitiga??es</h2>
          <ul>
            <li><span className="badge">Vieses</span> curadoria de dados e avalia??o cont?nua</li>
            <li><span className="badge">Privacidade</span> LGPD, anonimiza??o e minimiza??o</li>
            <li><span className="badge">Confiabilidade</span> humano no ciclo e valida??es</li>
          </ul>
        </section>
      </div>

      <div className="footer">? {new Date().getFullYear()} Integra??o IA na Justi?a ? Conte?do em portugu?s</div>
    </div>
  );
}
