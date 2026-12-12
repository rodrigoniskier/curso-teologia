import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u7-relacionamentos-sociais-e-lazer",
  disciplina: "TP02",
  unidade: 7,
  titulo: "O pastor, seu relacionamento social e o lazer",
  objetivo: "Planejar convívio social fora das atividades oficiais e proteger o descanso e o lazer do pastor e da família, com acordos de disponibilidade e cobertura pastoral.",
  topicosCobertos: [
    "O convívio social do pastor fora da igreja",
    "A importância do lazer para o pastor e sua família"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Convívio fora das atividades oficiais",
      paragrafos: [
        "Em um encontro de vizinhos, todos recorrem ao pastor para resolver uma questão, mas poucos sabem do que ele gosta ou como a família está. Quando toda relação passa a depender de uma tarefa ministerial, diminuem as oportunidades de hospitalidade recíproca e de receber cuidado. Em Romanos 12:9–16, a vida cristã inclui acolher, compartilhar a alegria, chorar com os que choram e tratar pessoas de toda condição com respeito.",
        "Convívio fora da programação da igreja pode incluir amizade com colegas de profissão, parentes, vizinhos e pessoas de outros círculos. Desenvolva relações nas quais seja possível conversar, ouvir e participar de uma atividade comum. Um amigo pode escutar uma dificuldade pessoal sem receber informações reservadas sobre a congregação. Quando alguém compartilha um problema que requer cuidado pastoral, proponha um momento adequado para a conversa e confirme como ela será acompanhada. A convivência ordinária deixa espaço para o compromisso com a comunidade, com os amigos e com a família."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. O lazer do ministro e o lazer da família",
      paragrafos: [
        "Em Marcos 6:30–44, Jesus convida os apóstolos a se retirarem para repousar depois do trabalho. A necessidade da multidão interrompe a retirada. A passagem permite reconhecer a necessidade real de descanso e a possibilidade de surgirem demandas legítimas. Reserve as interrupções para necessidades que realmente peçam resposta imediata. Se toda atividade pode ser adiada quando chega uma mensagem, o calendário precisa de cobertura e de critérios de urgência que outros também conheçam.",
        "Calvino trata do uso agradecido dos bens da vida presente no livro III, capítulo 10, das Institutas. O Catecismo Maior associa recreações legítimas à preservação da vida na resposta 135 e aborda distintamente a santificação do Dia do Senhor na resposta 117. Planeje lazer comum em ocasião adequada e dê à família real participação na escolha. Uma atividade compartilhada pode ser curta, acessível e frequente. Proteja também interesses e amizades de cada integrante da casa, conforme as responsabilidades e possibilidades de cada um."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Organize disponibilidade com a igreja",
      paragrafos: [
        "Converse com quem pode distribuir a cobertura. Defina quem recebe mensagens, o que exige contato no mesmo dia e quais assuntos podem esperar até o próximo horário. Comunique o canal de atendimento e combine em família como lidar com interrupções. Quando uma situação urgente demandar presença, retome o compromisso familiar em outro horário e confira se a intensidade de ocorrências sugere necessidade de revezamento mais efetivo.",
        "Em uma revisão mensal, conte quantos períodos protegidos foram de fato usados. Ouça a família sobre quantidade, qualidade e escolhas. Peça à liderança retorno sobre o funcionamento da cobertura e ajuste pontos concretos. O descanso regular ajuda o ministro a sustentar relações de cuidado sem abandonar a vida que compartilha com os seus."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u7-a1",
      titulo: "Planeje um encontro fora da rotina da igreja",
      enunciado: "Um ministro quer participar de um grupo de caminhada do bairro e se preocupa com o que pode contar sobre uma reunião difícil.",
      itens: [
        "Escolha como participar e contribuir com o grupo.",
        "Diferencie uma experiência pessoal de uma informação confidencial.",
        "Proponha como tratar uma necessidade pastoral que apareça na conversa."
      ],
      resposta: "Participe como vizinho e fale dos próprios sentimentos em termos gerais. Preserve dados e relatos que identifiquem pessoas da igreja. Se surgir uma necessidade que peça acompanhamento, marque conversa em ambiente adequado e explique como o contato poderá continuar."
    },
    {
      tipo: "atividade",
      id: "tp02-u7-a2",
      titulo: "Combine um período protegido em família",
      enunciado: "As últimas três tardes reservadas à família foram ocupadas por mensagens e reuniões sem urgência.",
      itens: [
        "Peça à família que escolha uma atividade viável.",
        "Defina cobertura e forma de informar o horário.",
        "Determine quando rever o acordo."
      ],
      resposta: "Escolham a data e a atividade em conjunto. Com a liderança, indiquem um contato de plantão e estabeleçam que assuntos rotineiros retornam ao próximo período de trabalho. Após algumas semanas, conversem sobre interrupções e sobre a participação real da família."
    },
    {
      tipo: "atividade",
      id: "tp02-u7-a3",
      titulo: "Trate uma urgência durante o descanso",
      enunciado: "Durante um passeio de família, chega um pedido urgente de acompanhamento ligado a uma internação.",
      itens: [
        "Identifique como confirmar a necessidade.",
        "Use o acordo de cobertura para decidir o que fazer.",
        "Reserve uma forma de retomar o compromisso interrompido."
      ],
      resposta: "O responsável pelo plantão verifica a situação e o que a família atendida precisa. Se a cobertura puder acompanhar, ela prossegue conforme combinado. Se a presença do ministro for necessária, ele avisa sua família, combina uma nova oportunidade de convivência e revê o revezamento caso as interrupções se tornem frequentes."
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
      nota: "Leia Romanos 12:9–16, Marcos 6:30–44 e observe a situação em que surge a pausa."
    },
    {
      id: "calvino-institutas",
      autor: "João Calvino",
      ano: "1559",
      titulo: "Institutes of the Christian Religion",
      publicacao: "Christian Classics Ethereal Library",
      url: "https://www.ccel.org/ccel/calvin/institutes.all.html",
      idioma: "en",
      tipo: "obra-primaria",
      acesso: "livre",
      nota: "Consulte o livro III, cap. 10, sobre o uso dos bens da vida presente."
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
      nota: "Compare as respostas 117 e 135 sobre o Dia do Senhor e a preservação da vida."
    }
  ],
  atualizadoEm: "2026-12-12"
};
