import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u15-musica-na-igreja",
  disciplina: "TP02",
  unidade: 15,
  titulo: "O pastor e a música da igreja",
  objetivo: "Avaliar letra, função litúrgica e cantabilidade do repertório e organizar a formação contínua de quem lidera o canto na igreja.",
  topicosCobertos: [
    "Critérios para a música na igreja",
    "Instrução das pessoas responsáveis pela música na igreja"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Escute o que a congregação está cantando",
      paragrafos: [
        "Num ensaio, a equipe executa com precisão um cântico novo. No culto, grande parte da igreja entra tarde, os instrumentos abafam as vozes e a expressão central da letra permanece ambígua. O pastor pode discutir elementos distintos com a equipe. Precisa perguntar o que o texto ensina, por que foi escolhido para aquele momento e em que condições a congregação consegue participar.",
        "Efésios 5:18–21 e Colossenses 3:12–17 relacionam o canto à gratidão, à habitação da Palavra e à mútua edificação. Em 1 Coríntios 14:15–17 e 26, a edificação da assembleia orienta a inteligibilidade. Westminster XXI.1 e 5 situa a adoração sob as Escrituras e reconhece o lugar do canto. Na IPB, os arts. 7º e 8º dos Princípios de Liturgia descrevem a finalidade do culto público e incluem os cânticos sagrados entre seus atos ordinários."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Critérios para aprovar, adaptar ou adiar um cântico",
      paragrafos: [
        "Leia a letra inteira, incluindo repetições. Identifique a quem ela se dirige, o que afirma sobre Deus e sua obra e que resposta pede aos que cantam. Examine passagens bíblicas que ela evoca. Uma metáfora pode exigir interpretação à luz das estrofes. Registre a expressão problemática e a razão teológica de uma eventual revisão de escolha.",
        "Situe o cântico na ordem do culto. Louvor, confissão, gratidão e resposta à Palavra têm funções reconhecíveis. A escolha deve cooperar com o conjunto da liturgia e seguir a orientação da igreja. Depois, teste cantabilidade. Ouça a congregação no tom e na velocidade propostos, avalie a extensão melódica, a clareza das entradas, a projeção da letra e o equilíbrio sonoro. Uma dificuldade de arranjo pode ser ajustada. Uma afirmação doutrinária inadequada exige exame do repertório."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Instrua quem prepara e conduz o canto",
      paragrafos: [
        "Combine uma rotina simples. A equipe apresenta a letra e o lugar do cântico no culto antes do ensaio. O ministro oferece orientação teológica e litúrgica, e os músicos avaliam tom, andamento, acompanhamento e condições de participação. O Conselho exerce a supervisão correspondente à sua competência. Em decisões controversas, explicite o fundamento, ouça a equipe e use os canais da igreja.",
        "Inclua na formação princípios de adoração, leitura de letras em contexto, preparação de salmos e hinos, condução de entradas e acompanhamento da comunidade. Ao introduzir um cântico, reserve uma explicação curta ou uma repetição que ajude a comunidade a aprender. Um retorno de ensaio pode tratar um ponto observável de cada vez, como a dificuldade de sustentar a última frase. A página do Conselho de Música da IPB situa a avaliação do repertório na relação entre habilidade, alegria e doutrina."
      ]
    },
    {
      tipo: "texto",
      titulo: "4. Revise o repertório ao longo do tempo",
      paragrafos: [
        "Observe em um período de cultos como a igreja canta, o que é repetido e quais temas da fé raramente aparecem. Ouça pessoas de idades e experiências diversas. Ajuste o que a equipe pode rever no próximo ensaio e leve ao responsável decisões mais amplas. Preserve previsibilidade quando uma parte considerável da igreja ainda aprende uma melodia. Ao incorporar uma nova peça, mantenha a continuidade do canto e do ensino da comunidade."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u15-a1",
      titulo: "Avalie uma escolha para o próximo culto",
      enunciado: "Um cântico recém-ensaiado tem letra clara, mas sua extensão melódica faz grande parte da igreja parar na frase final.",
      itens: [
        "Identifique que critério precisa de ajuste.",
        "Proponha um teste musical.",
        "Diga como verificar o efeito no culto."
      ],
      resposta: "O problema observado é de cantabilidade. Teste outra tonalidade, fraseado ou andamento com vozes diferentes. No culto, escute se a assembleia completa a frase com segurança e ajuste novamente se necessário."
    },
    {
      tipo: "atividade",
      id: "tp02-u15-a2",
      titulo: "Revise uma letra ambígua",
      enunciado: "A equipe apresenta um cântico para resposta à pregação, mas uma frase repetida dá margem a atribuir à pessoa aquilo que a passagem atribui a Deus.",
      itens: [
        "Diga o que ler antes de decidir.",
        "Indique como conversar com a equipe.",
        "Escolha um encaminhamento se a ambiguidade permanecer."
      ],
      resposta: "Leia a letra inteira e a passagem em contexto. Mostre a implicação da frase e o objetivo litúrgico à equipe. Se o problema permanecer, escolha outro cântico adequado e encaminhe a revisão do repertório pelo procedimento da igreja."
    },
    {
      tipo: "atividade",
      id: "tp02-u15-a3",
      titulo: "Treine quem vai conduzir os cânticos",
      enunciado: "Duas pessoas novas servirão pela primeira vez na condução do canto.",
      itens: [
        "Escolha um foco teológico e um foco musical para o ensaio.",
        "Diga como elas poderão praticar com supervisão.",
        "Defina um retorno verificável."
      ],
      resposta: "Peça que expliquem por que determinada letra serve a um ato do culto e pratiquem entradas com um acompanhamento que deixe a assembleia audível. Dê a cada pessoa uma parte acompanhada e revejam depois a clareza da condução e a resposta da congregação."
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
      nota: "Leia Efésios 5:18–21; Colossenses 3:12–17; 1 Coríntios 14:15–17,26."
    },
    {
      id: "cfw-ipib",
      autor: "Assembleia de Westminster",
      ano: "1647",
      titulo: "Confissão de Fé de Westminster",
      publicacao: "Igreja Presbiteriana Independente do Brasil",
      url: "https://ipib.org.br/confissao-de-fe-de-westminster/",
      idioma: "pt",
      tipo: "documento",
      acesso: "livre",
      nota: "Consulte Westminster XXI.1 e 5 sobre a regra do culto e o lugar do canto."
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
      nota: "Consulte os Princípios de Liturgia, arts. 7º–8º, e o art. 31, alínea d, da Constituição da IPB sobre a orientação da liturgia."
    },
    {
      id: "ipb-conselho-musica",
      autor: "Igreja Presbiteriana do Brasil",
      ano: "s.d.",
      titulo: "Conselho de Música da Igreja Presbiteriana do Brasil",
      publicacao: "Igreja Presbiteriana do Brasil",
      url: "https://www.ipb.org.br/conselho-de-musica-da-igreja-presbiteriana-do-brasil",
      idioma: "pt",
      acesso: "livre",
      nota: "Leia a apresentação institucional do Conselho de Música da IPB sobre a avaliação da música da igreja.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
