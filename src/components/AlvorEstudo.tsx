import Reveal from "./Reveal";
import sol from "../assets/al-sol.webp";
import orb from "../assets/al-orb.webp";

const estudo = {"h": ["Conceito", "Como funciona", "No banco"], "r": [["Interface conversacional", "A pessoa pede em linguagem natural", "“Quanto gastei com mercado este mês?”"], ["Interface generativa", "A IA monta cartões e gráficos sob demanda", "Um gráfico de gastos aparece na conversa"], ["Interface com agente", "A IA executa passos e mostra o que fez", "Prepara o Pix e espera a aprovação"], ["Zero UI", "Interação sem tela, por voz ou contexto", "Consultar o saldo só falando"]]};
const mercado = {"h": ["Quem", "O que já faz", "O que o Alvor propõe"], "r": [["FAB First (Emirados)", "App com transferências, pagamentos e análises por conversa", "Sair do formato de chat"], ["Nubank para IAs", "Assistentes externos consultam a conta e preparam Pix de compras, com aprovação no app", "Experiência própria, com a cara do banco"], ["Banco do Brasil", "Conversa por voz ou texto; em testes por mensageria, 69% mais Pix concluídos", "Interface que se monta, sem menus por trás"], ["Bradesco BIA", "Pix por texto, voz e QR code no app e no WhatsApp", "A conversa como o app inteiro"]]};
const numeros = [["R$ 3 bi", "previstos pelos bancos no Brasil para IA, analytics e dados em 2026 (Febraban)"], ["71%", "citam chatbots e voicebots entre as principais aplicações de agentes de IA (Febraban)"], ["Até 10%", "dos lucros globais do setor em risco em 5 a 10 anos para quem não se reinventar (McKinsey)"]];
const nomes = [["Alvor", "Escolhido: a primeira luz do dia"], ["Prosa", "Primeira sugestão: o banco como conversa"], ["Devir", "O vir a ser; já é nome de editora"], ["Porvir", "O que está por vir; já usado na educação"]];
const cores = [["Brasa", "#F15A3A", "#1A0C12"], ["Pêssego", "#FFB08A", "#1A0C12"], ["Terracota", "#6D261F", "#FFFFFF"], ["Creme", "#FFF1EA", "#1A0C12"], ["Noite", "#0F172A", "#FFFFFF"]];
const fontes = [["UX e interface generativa", [["Nielsen Norman Group: Generative UI", "https://www.nngroup.com/articles/generative-ui/"], ["Nielsen Norman Group: AI paradigm", "https://www.nngroup.com/articles/ai-paradigm/"], ["Nielsen Norman Group: State of UX 2026", "https://www.nngroup.com/articles/state-of-ux-2026/"], ["Nielsen Norman Group: AI agents as users", "https://www.nngroup.com/articles/ai-agents-as-users/"], ["Google Developers: A2UI 1.0", "https://developers.googleblog.com/en/a2ui-1-0-generative-ui"], ["Smashing Magazine: the best interface is no interface", "https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/"], ["UX Collective: UX trends 2027", "https://uxdesign.cc/ux-trends-2027-beyond-interface-design-23e55b1daf07"], ["AI Accelerator Institute: 7 interface architectures", "https://www.aiacceleratorinstitute.com/nobody-wants-another-chatbot-7-interface-architectures-worth-building/"]]], ["Bancos e mercado", [["FFNews: FAB First", "https://ffnews.com/news/fab-launches-fab-first-shaping-the-future-of-ai-native-banking-2c67ac5a"], ["Jornada Marketing: Nubank para IAs", "https://jornadamarketing.com.br/nubank-para-ias/"], ["Mobile Time: Banco do Brasil e Pix com IA", "https://www.mobiletime.com.br/noticias/09/07/2026/bb-aumento-pix-ia/"], ["Banking News AI: chatbots em bancos", "https://www.bankingnewsai.com/ai-chatbots-in-banking"], ["Itaú Emps", "https://feito.itau.com.br/itau-emps-banco-digital-com-ia-para-empreendedores"], ["Let's Money: Nubank e agentes externos", "https://www.letsmoney.com.br/ia/nubank-agentes-ia-externos-conta-2027/"], ["Seu Dinheiro: Bradesco e Santander", "https://www.seudinheiro.com/2026/empresas/seu-proximo-gerente-pode-ser-uma-ia-veja-como-bradesco-e-santander-estao-se-preparando-e-se-os-apps-de-banco-vao-acabar-miql/"], ["Deloitte: Pesquisa Febraban 2026", "https://www.deloitte.com/br/pt/about/press-room/pesquisa-febraban-2026-volume-2.html"], ["McKinsey: agentic AI in banking", "https://www.mckinsey.com/industries/financial-services/our-insights/banking-matters/agentic-ai-will-shake-up-banking-shrinking-global-profit-pools"]]], ["Segurança e regulação", [["Nubank: segurança", "https://blog.nubank.com.br/nubank-seguranca/"], ["Tecnoblog: agentes de IA na conta", "https://tecnoblog.net/noticias/nubank-libera-chatgpt-claude-e-outros-agentes-de-ia-direto-na-conta"], ["Inter: segurança", "https://inter.co/seguranca/"], ["FAB: digital security", "https://bankfab.com/en-ae/personal/help-and-support/digital-banking/mobile-banking/digital-security"], ["NDM Advogados: BCB 538 e CMN 5.274", "https://ndmadvogados.com.br/artigo/seguranca-cibernetica-bcb-538-cmn-5274/"], ["Agência Brasil: regras do Pix", "https://agenciabrasil.ebc.com.br/economia/noticia/2026-02/novas-regras-de-seguranca-do-pix-entram-em-vigor-veja-mudancas"], ["NeoFeed: pagamentos por agentes de IA", "https://neofeed.com.br/insiders/2026-o-banco-central-fechou-as-portas-a-pergunta-agora-e-quem-responde/"], ["Amadeu Santos: IA no sistema financeiro", "https://amadeusesantos.com.br/bc-ia-sistema-financeiro-governanca/"]]], ["Referências visuais e de experiência", [["Memorables: AI interfaces", "https://memorabl.es/inspiration/ai-interfaces"], ["UXDA: financial UX concepts", "https://theuxda.com/blog/10-most-interesting-financial-ui-ux-designs"], ["Euristiq: AI-native design", "https://euristiq.com/case-studies/ai-native-design/"]]]] as [string, [string, string][]][];

function Tabela({ h, r }: { h: string[]; r: string[][] }) {
  return (
    <div className="alv-tabela">
      <table>
        <thead><tr>{h.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {r.map((l) => (
            <tr key={l[0]}>{l.map((c, i) => <td key={i} data-label={h[i]}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AlvorEstudo() {
  return <Reveal className="alv-board"><Tabela {...estudo} /></Reveal>;
}

export function AlvorMercado() {
  return (
    <Reveal className="alv-board">
      <Tabela {...mercado} />
      <h3>Números do mercado</h3>
      <ul className="alv-cards">
        {numeros.map(([n, d]) => <li key={n}><b>{n}</b><span>{d}</span></li>)}
      </ul>
    </Reveal>
  );
}

export function AlvorIdentidade() {
  return (
    <Reveal className="alv-board">
      <div className="alv-marca">
        <img src={sol} alt="Símbolo: sol nascendo, feito de pontos" loading="lazy" />
        <strong data-no-tr>alvor</strong>
        <img src={orb} alt="Esfera de pontos do assistente" loading="lazy" />
      </div>
      <h3>Paleta</h3>
      <ul className="alv-cores">
        {cores.map(([n, hex, ink]) => <li key={hex} style={{ background: hex, color: ink }}><b>{n}</b><span>{hex}</span></li>)}
      </ul>
      <h3>Tipografia: Inter Tight</h3>
      <p>Negrito: o banco fala. Leve: a pessoa fala.</p>
      <h3>Caminho do nome</h3>
      <ul className="alv-cards">
        {nomes.map(([n, d]) => <li key={n}><b data-no-tr>{n}</b><span>{d}</span></li>)}
      </ul>
    </Reveal>
  );
}

export function AlvorFontes() {
  return (
    <Reveal className="alv-board alv-fontes">
      {fontes.map(([t, l]) => (
        <div key={t}>
          <h3>{t}</h3>
          <ul>
            {l.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" data-no-tr>{n}</a></li>)}
          </ul>
        </div>
      ))}
    </Reveal>
  );
}
