import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u5-vida-financeira",
  disciplina: "TP02",
  unidade: 5,
  titulo: "O pastor e o cuidado com sua vida financeira",
  objetivo: "Reconhecer riscos no uso do dinheiro, elaborar um orçamento doméstico aplicável à realidade pastoral e estabelecer limites transparentes entre recursos pessoais e recursos da igreja.",
  topicosCobertos: [
    "Os perigos das finanças mal administradas",
    "A saúde financeira é fundamental para um pastorado sadio"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Quando uma despesa previsível vira urgência",
      paragrafos: [
        "Uma família pastoral tem renda mensal de R$ 4.600. As despesas essenciais somam R$ 3.500, as parcelas de compromissos anteriores chegam a R$ 700 e outras despesas recorrentes, incluindo provisões para gastos anuais, somam R$ 600. A diferença de R$ 200 é coberta a cada mês no cartão. O problema aparece antes da fatura. Ela registra a falta de margem que o orçamento já permitia identificar.",
        "Em 1 Timóteo 6:6–10 e 17–19, Paulo trata tanto do desejo de enriquecer quanto da responsabilidade de quem possui recursos. Ganho, poupança e uso de bens precisam ser examinados à luz do contentamento, da generosidade e do cuidado com os dependentes. Na resposta 141, o Catecismo Maior inclui prudência na administração e respeito ao que é devido aos outros. Uma renda insuficiente pode ter causas de trabalho e renda que exigem conversa honesta e medidas compartilhadas."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Os perigos das finanças mal administradas",
      paragrafos: [
        "Contas incompletas favorecem juros recorrentes, atrasos e decisões tomadas sob pressão. A renda irregular agrava o risco quando os meses melhores passam a financiar despesas fixas de todos os meses. Registre o que já foi recebido, o que é esperado, datas e valores das obrigações. Dê lugar a despesas anuais previsíveis. Com esses dados, a família pode distinguir o déficit regular de um gasto excepcional e discutir mudanças que podem manter.",
        "O ofício pode criar acesso a doações, adiantamentos e informações privadas de pessoas que oferecem ajuda. Em 2 Coríntios 8:18–21, Paulo providencia supervisão para a oferta a fim de agir corretamente também aos olhos das pessoas. Separe contas, documentos e autorizações do domicílio e da igreja. Numa despesa ministerial paga pelo pastor, registre finalidade, recibo e pedido de reembolso pelos procedimentos da igreja. Numa oferta designada, preserve sua destinação e a prestação de contas. Se uma necessidade familiar exige auxílio, trate-a pelo canal formal com pessoas que podem deliberar sobre ela."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Saúde financeira e continuidade do ministério",
      paragrafos: [
        "No módulo sobre orçamento pessoal e familiar, o Banco Central organiza a prática em planejamento, registro, agrupamento e avaliação. Planeje o próximo mês com receitas e despesas estimadas. Registre o que de fato ocorreu, agrupe despesas por finalidade e avalie a diferença. Para uma renda irregular, compare meses e faça uma previsão prudente. A reserva, quando o orçamento comportar, pode ser planejada de acordo com as necessidades e os riscos do domicílio.",
        "Paulo sustenta em 1 Coríntios 9:7–14 o direito ao sustento de quem anuncia o evangelho, antes de explicar por que abriu mão desse direito na ocasião. Na IPB, o art. 35 da Constituição atribui às igrejas o sustento dos pastores efetivo e auxiliar. Converse no foro competente sobre as condições acordadas, os valores e sua regularidade. A conversa pode incluir a revisão da carga de trabalho e das expectativas quando as condições reais divergirem das assumidas. Registre a decisão conforme a política da igreja e proteja detalhes pessoais que não precisem circular."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u5-a1",
      titulo: "Encontre a diferença no orçamento",
      enunciado: "Use os valores do caso inicial e suponha que nenhuma receita extra está confirmada.",
      itens: [
        "Some os gastos e calcule o saldo.",
        "Proponha uma pergunta para a conversa da família.",
        "Escolha uma medida que possa ser conferida no mês seguinte."
      ],
      resposta: "Os gastos somam R$ 4.800 e excedem a renda em R$ 200. A família pode identificar quais despesas podem ser reduzidas sem transferir custos essenciais para o cartão. No mês seguinte, pode comparar o valor previsto com as despesas registradas e verificar se o déficit se repetiu."
    },
    {
      tipo: "atividade",
      id: "tp02-u5-a2",
      titulo: "Trate um reembolso sem confundir contas",
      enunciado: "O pastor pagou com recursos pessoais uma despesa de visita autorizada e foi convidado a compensar o valor usando uma doação entregue em dinheiro.",
      itens: [
        "Diga o que precisa ser documentado.",
        "Defina como encaminhar a doação designada.",
        "Indique quem deve apreciar o pedido de reembolso."
      ],
      resposta: "Mantenha o comprovante e registre a finalidade da visita. Encaminhe a doação conforme a destinação e o procedimento da igreja. Apresente o pedido à instância responsável pela conferência e autorização, de modo que doação e reembolso tenham registros próprios."
    },
    {
      tipo: "atividade",
      id: "tp02-u5-a3",
      titulo: "Prepare uma conversa sobre sustento",
      enunciado: "Em dois meses seguidos o sustento combinado foi pago após o vencimento das contas da família.",
      itens: [
        "Identifique os dados que devem chegar à liderança.",
        "Use 1 Coríntios 9 e o art. 35 para situar o dever da igreja.",
        "Proponha uma decisão cujo cumprimento possa ser observado."
      ],
      resposta: "Apresente o que foi acordado e as datas efetivas, com o grau de detalhe necessário. O ofício tem direito a sustento e a situação requer diálogo no foro competente. Uma decisão verificável indica responsável, datas realistas, forma de avisar sobre atrasos e data de acompanhamento."
    }
  ],
  fontes: [
    {
      id: "biblia-livre-ebible",
      autor: "Diego Santos, Mario Sérgio e Marco Teles",
      ano: "2018",
      titulo: "Bíblia Livre",
      publicacao: "eBible.org",
      url: "https://ebible.org/porbr2018/",
      idioma: "pt",
      tipo: "traducao",
      acesso: "livre",
      nota: "Leia 1 Timóteo 6:6–10,17–19; 1 Coríntios 9:7–18; 2 Coríntios 8:16–24."
    },
    {
      id: "catecismo-maior",
      autor: "Assembleia de Westminster",
      ano: "1647",
      titulo: "O Catecismo Maior de Westminster",
      publicacao: "Monergismo",
      url: "https://www.monergismo.com/textos/catecismos/catecismomaior_westminster.htm",
      idioma: "pt",
      tipo: "documento",
      acesso: "livre",
      nota: "Leia a resposta 141 sobre a administração responsável de bens e obrigações."
    },
    {
      id: "manual-presbiteriano",
      autor: "Igreja Presbiteriana do Brasil",
      ano: "2025",
      titulo: "Manual Presbiteriano",
      publicacao: "Igreja Presbiteriana do Brasil",
      url: "https://www.ipb.org.br/content/Downloads/manual_presbiteriano_2025.pdf",
      idioma: "pt",
      tipo: "documento",
      acesso: "livre",
      nota: "Consulte a Constituição da IPB, art. 35, e as notas correspondentes sobre o sustento pastoral."
    },
    {
      id: "bcb-caderno-educacao-financeira",
      autor: "Banco Central do Brasil",
      ano: "2026",
      titulo: "Caderno de Educação Financeira — 2ª edição revisada",
      publicacao: "Banco Central do Brasil",
      url: "https://www.bcb.gov.br/content/cidadaniafinanceira/documentos_cidadania/cuidando_do_seu_dinheiro_gestao_de_Financas_Pessoais/caderno_cidadania_financeira.pdf",
      idioma: "pt",
      acesso: "livre",
      nota: "Estude o módulo 2 sobre orçamento e use os exercícios para praticar planejamento, registro, agrupamento e avaliação.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
