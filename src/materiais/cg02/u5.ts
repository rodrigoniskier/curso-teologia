import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg02-u5-coordenacao-subordinacao-periodo-misto",
  disciplina: "CG02",
  unidade: 5,
  titulo: "Análise do período composto",
  objetivo: "Delimitar orações em períodos compostos, distinguir coordenação e subordinação e explicitar suas relações em períodos mistos, inclusive em textos de estudo bíblico e teológico.",
  topicosCobertos: [
    "Coordenação",
    "Subordinação",
    "Períodos mistos"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Duas maneiras de ligar orações",
      paragrafos: [
        "Compare «A equipe revisou o estudo e preparou as perguntas» com «A equipe espera que a turma leia o estudo». Na primeira, os dois atos são apresentados lado a lado. Nenhuma das duas orações ocupa um lugar sintático dentro da outra. A coordenação pode ocorrer com conectivo, como «e», ou sem conectivo expresso, como em «A equipe revisou o estudo, preparou as perguntas».",
        "Na segunda, «que a turma leia o estudo» preenche o conteúdo esperado pelo verbo «espera». Essa oração desempenha uma função em relação à principal. É uma oração subordinada substantiva objetiva direta na classificação tradicional. A possibilidade de dizer «A equipe espera isso» ajuda a reconhecer a função do segmento inteiro."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Função sintática e relação de sentido",
      paragrafos: [
        "A oração substantiva pode desempenhar função típica de um grupo nominal. Em «Convém que todos participem», a oração «que todos participem» funciona como sujeito de «convém». A subordinada adjetiva caracteriza um antecedente, como em «Os alunos que leram a carta fizeram perguntas», em que «que leram a carta» restringe o conjunto dos alunos.",
        "A subordinada adverbial exprime, entre outras relações, tempo, condição, causa, concessão ou finalidade. Em «Quando a aula terminou, o grupo começou a revisão», o primeiro segmento indica o momento da ação principal. Em «Embora tivesse pouco tempo, a equipe conferiu as referências», há concessão. O conectivo é uma pista. Confirme a relação pelo papel da oração na estrutura e pelo sentido que assumiu no contexto."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "Mapeie um período misto",
      enunciado: "«O professor pediu que a turma lesse a carta, mas a equipe adiou a discussão.»",
      explicacao: "Separamos «O professor pediu [que a turma lesse a carta]» e «a equipe adiou a discussão», coordenadas com relação adversativa. Dentro do primeiro membro, a oração entre colchetes é subordinada substantiva objetiva direta, selecionada por «pediu». Há três orações e duas relações sintáticas."
    },
    {
      tipo: "texto",
      titulo: "3. Use a pontuação para preservar o alcance",
      paragrafos: [
        "Em «Os participantes que revisaram o texto receberam o arquivo», há uma restrição. Em «Os participantes, que revisaram o texto, receberam o arquivo», a relativa aparece como explicação sobre o conjunto referido. Antes de mudar a pontuação de um período, identifique quem a oração caracteriza e determine se o autor quer delimitar um grupo ou acrescentar uma informação.",
        "Ao ler uma tradução bíblica ou uma exposição doutrinária, marque primeiro os núcleos verbais. Em seguida, rotule o que cada oração faz e examine conectivos e pontuação. Ao reescrever um período longo como dois períodos, preserve relações de condição e concessão que têm efeito sobre a força da afirmação."
      ]
    },
    {
      tipo: "atividade",
      id: "cg02-u5-a1",
      titulo: "Compare coordenação e subordinação",
      enunciado: "Analise «O professor publicou o texto e explicou os critérios» e «O professor explicou que os critérios seriam debatidos».",
      itens: [
        "Delimite as orações.",
        "Indique a relação entre elas em cada caso.",
        "Teste a função da oração introduzida por «que»."
      ],
      resposta: "No primeiro período, «publicou» e «explicou» organizam duas orações coordenadas. No segundo, «que os critérios seriam debatidos» funciona como objeto direto de «explicou». Teste a construção «O professor explicou isso»."
    },
    {
      tipo: "atividade",
      id: "cg02-u5-a2",
      titulo: "Reconstrua um período misto",
      enunciado: "Analise «Embora o tempo fosse curto, a turma revisou o relatório, mas a coordenação adiou a entrega».",
      itens: [
        "Identifique as três orações.",
        "Classifique a relação do primeiro segmento.",
        "Explique que segmentos são ligados por «mas»."
      ],
      resposta: "«Embora o tempo fosse curto» é subordinada adverbial concessiva, ligada a «a turma revisou o relatório». «Mas a coordenação adiou a entrega» se coordena adversativamente ao membro cujo núcleo principal é «a turma revisou o relatório»."
    },
    {
      tipo: "atividade",
      id: "cg02-u5-a3",
      titulo: "Revise mantendo a relação lógica",
      enunciado: "Reescreva «Se a reunião terminar cedo, os alunos apresentarão o resumo, mas a discussão ficará para outra data» em dois períodos.",
      itens: [
        "Identifique condição e contraste.",
        "Preserve o caráter condicional da apresentação.",
        "Explique a mudança de encadeamento."
      ],
      resposta: "Uma possibilidade é «Se a reunião terminar cedo, os alunos apresentarão o resumo. A discussão, porém, ficará para outra data.» A condição continua no primeiro período e «porém» conserva a oposição entre a apresentação e o adiamento da discussão."
    }
  ],
  fontes: [
    {
      id: "cecierj-ceja-coordenacao",
      autor: "Amadeu da Silva Guedes, Simone Aparecida Lesiko e Sonia Regina de Brito Fonseca",
      ano: "2019",
      titulo: "CEJA — Língua Portuguesa, fascículo 11",
      publicacao: "Fundação CECIERJ",
      url: "https://canal.cecierj.edu.br/052019/56c308a0f82bc7ea091dd9540a150607.pdf",
      idioma: "pt",
      acesso: "livre",
      nota: "Unidade 26 do fascículo 11, sobre coordenação e subordinação na organização dos períodos.",
      tipo: "curso"
    },
    {
      id: "cecierj-linguistica-ii-sintaxe",
      autor: "Eduardo Kenedy e Ricardo Lima",
      ano: "2013",
      titulo: "Linguística II — volume 2",
      publicacao: "Fundação CECIERJ / Consórcio CEDERJ",
      url: "https://canal.cecierj.edu.br/012016/34b97bdb80761585cf64577066b63726.pdf",
      idioma: "pt",
      acesso: "livre",
      nota: "Aula 9, para delimitar orações como constituintes e reconhecer o encaixe sintático.",
      tipo: "curso"
    }
  ],
  atualizadoEm: "2026-12-12"
};
