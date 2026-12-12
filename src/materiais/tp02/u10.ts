import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u10-tempo-parcial-e-trabalho-externo",
  disciplina: "TP02",
  unidade: 10,
  titulo: "Diferentes configurações da vocação",
  objetivo: "Planejar um pastorado de tempo parcial e analisar condições para conciliar um trabalho fora da igreja com a assistência ao rebanho e os deveres próprios de cada atividade.",
  topicosCobertos: [
    "Pastor de tempo parcial",
    "Trabalhos fora da igreja"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Um ministério com horários e responsabilidades definidos",
      paragrafos: [
        "Uma igreja pequena propõe que seu pastor trabalhe na comunidade em três manhãs e assuma alguns compromissos à noite. Ele já dá aulas em outro local. As conversas começam pelo domingo e pelo valor do sustento. Ainda falta decidir como serão preparadas as aulas e pregações, quais visitas poderão ser compartilhadas e quem acompanhará a igreja quando o pastor estiver em sala de aula.",
        "Neste estudo, tempo parcial descreve a disponibilidade pactuada para uma função pastoral. Trabalho fora da igreja descreve uma segunda atividade profissional. Os termos respondem a perguntas diferentes. Antes de usar rótulos, esclareça o vínculo eclesiástico, as atribuições, a carga possível e os critérios para mudanças. Se o trabalho externo for acrescentado depois, traga novamente as responsabilidades e a cobertura à mesa."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Sustento, vocação e organização em tempo parcial",
      paragrafos: [
        "Em 1 Coríntios 9:7–18, Paulo defende que os que anunciam o evangelho têm direito a sustento e explica por que deixou de exercer esse direito nas circunstâncias descritas. Em Atos 18:1–5, ele trabalha com Áquila e Priscila e também ensina. Leia as duas passagens em conjunto. Uma decisão apostólica situada mostra que o exercício do ministério pode conviver com outra atividade, preservado o dever da igreja de tratar o sustento com seriedade.",
        "Ponha por escrito as horas e os períodos disponíveis, os compromissos de ensino e assistência, a cobertura pelos oficiais e a forma de pedir apoio quando uma nova demanda ultrapassar a capacidade prevista. Inclua tempo de preparação e deslocamento. Confirme no Conselho e, quando couber, no Presbitério, quais são as atribuições e condições aplicáveis. O art. 35 da Constituição da IPB trata do sustento do efetivo e do auxiliar, e o art. 36 descreve deveres do ministro que pastoreia. A organização de tempo precisa responder concretamente por esses deveres."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. O que avaliar no trabalho fora da igreja",
      paragrafos: [
        "Uma atividade profissional pode sustentar a família, ampliar convívio com a comunidade e trazer experiências úteis para o serviço. A compatibilidade depende de horários, deslocamento, exigências de disponibilidade e separação de responsabilidades. Examine como proceder se um cliente ou colega também for membro da igreja. Use os canais próprios de cada atividade, preserve a confidencialidade e trate conflitos de interesse junto a quem tem responsabilidade sobre o caso.",
        "Combine uma revisão da carga de trabalho após um período definido. Pergunte quais compromissos foram cumpridos, quais dependeram com frequência de improviso, quais cuidados ficaram sem cobertura e como a família foi afetada. Se o padrão ultrapassar os limites pactuados, leve dados e propostas ao foro competente. A revisão pode ajustar horários, prioridades ou pessoal antes que o acúmulo seja absorvido por quem tem menos condições de recusar."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u10-a1",
      titulo: "Monte uma escala viável",
      enunciado: "Um pastor atende à igreja pela manhã em três dias da semana e está em outro trabalho no restante do horário comercial.",
      itens: [
        "Reserve tempo de preparo, atendimento e descanso.",
        "Nomeie uma cobertura durante o trabalho externo.",
        "Indique o que avaliar na revisão."
      ],
      resposta: "Registre períodos reais de preparo e atendimento, preserve descanso e combine com oficiais como acolher demandas durante o outro trabalho. Após o primeiro mês, verifique atrasos, visitas acompanhadas e horários que precisem de ajuste."
    },
    {
      tipo: "atividade",
      id: "tp02-u10-a2",
      titulo: "Resolva um conflito de papéis",
      enunciado: "Um membro da igreja deseja prestar um serviço remunerado na empresa em que o pastor trabalha e quer conversar sobre o assunto depois do culto.",
      itens: [
        "Identifique os dois papéis envolvidos.",
        "Indique o canal apropriado para a questão profissional.",
        "Diga como conduzir o cuidado pastoral se houver frustração."
      ],
      resposta: "Encaminhe a contratação pelo canal regular da empresa, com avaliação imparcial. A conversa pastoral pode acolher a frustração sem prometer favorecimento nem divulgar dados da empresa ou de outros candidatos."
    },
    {
      tipo: "atividade",
      id: "tp02-u10-a3",
      titulo: "Converse sobre uma carga que aumentou",
      enunciado: "Após três meses, o número de noites de reunião dobrou sem que a cobertura tenha sido revisada.",
      itens: [
        "Liste os dados a apresentar.",
        "Proponha uma mudança que cumpra os deveres pastorais.",
        "Defina quem poderá aprovar e revisar o acordo."
      ],
      resposta: "Compare agenda pactuada e executada. Ofereça uma divisão por atribuições, reserve as tarefas essenciais e proponha novo horário ou equipe para as demais. Encaminhe ao Conselho e ao Presbitério conforme sua competência e marque data de revisão."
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
      nota: "Compare Atos 18:1–5 com 1 Coríntios 9:7–18 e 1 Tessalonicenses 2:7–12."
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
      nota: "Leia os arts. 35 e 36 da Constituição da IPB. Examine as atribuições e o sustento no vínculo eclesiástico concreto."
    }
  ],
  atualizadoEm: "2026-12-12"
};
