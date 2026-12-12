import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg07-u1-fundamentos-conceituais-e-historicos",
  disciplina: "CG07",
  unidade: 1,
  titulo: "Fundamentos conceituais e históricos",
  objetivo: "Definir o objeto da Psicologia, situar a formação de suas principais escolas e avaliar o que diferentes métodos permitem concluir, em diálogo com a antropologia reformada.",
  topicosCobertos: [
    "Definição de Psicologia",
    "Resumo histórico",
    "Métodos",
    "As principais linhas da Psicologia"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Transforme uma afirmação em pergunta investigável",
      paragrafos: [
        "Depois de uma aula, dois estudantes dizem ter se distraído mais com o celular em cima da carteira. Uma professora quer saber se essa experiência se repete em outras turmas. Ela precisa definir o que chama de distração, como observará o fenômeno e o que permitirá comparar situações. A passagem de uma impressão para uma pergunta que admite verificação ajuda a situar o trabalho da Psicologia.",
        "Psicologia é o estudo científico do comportamento e dos processos mentais. Atos observáveis, como escolhas e respostas, fornecem uma parte dos dados. Atenção, percepção e outros processos são investigados por indicadores, tarefas, relatos ou combinações de medidas. Um desempenho numa tarefa mede uma resposta sob certas condições. A relação entre essa medida e o processo que se quer estudar precisa ser sustentada."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Da reflexão sobre a mente à pesquisa psicológica",
      paragrafos: [
        "Filósofos, médicos e fisiologistas estudaram memória, sensação e ação muito antes de existirem cursos de Psicologia. A instalação, em 1879, do laboratório de Wilhelm Wundt em Leipzig tornou-se um marco da institucionalização da psicologia experimental. William James, em The Principles of Psychology (1890), examinou temas como hábito e atenção e costuma ser associado à tradição funcionalista. Em contraste histórico com o estruturalismo de Edward Titchener, que buscava decompor a experiência consciente, a tradição funcionalista dava atenção ao papel dos processos mentais na adaptação.",
        "O século XX ampliou o campo. A Gestalt investigou a organização da experiência perceptiva. A psicanálise, associada a Freud, propôs interpretações sobre conflito psíquico e processos inconscientes. Correntes comportamentais estudaram aprendizagem e relações entre ação e ambiente. O humanismo deu atenção à experiência pessoal e ao desenvolvimento. A psicologia cognitiva investigou processos como memória, linguagem e solução de problemas. Perspectivas biológicas e socioculturais ampliam as perguntas que se podem formular. Em cada tradição, examine a afirmação específica e a evidência disponível para ela."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Escolha um método compatível com a pergunta",
      paragrafos: [
        "A observação registra o comportamento em contexto. Entrevistas e questionários permitem estudar relatos, expectativas e sentidos atribuídos à experiência. Um estudo de caso descreve uma situação em profundidade. Métodos correlacionais acompanham a associação entre medidas, como horas de sono relatadas e desempenho numa tarefa. Com esse delineamento, explicações como carga de trabalho ou horário da aula podem permanecer abertas.",
        "Em um experimento, o pesquisador manipula uma condição e compara os resultados. Alocação aleatória, medidas consistentes e tratamento equivalente dos grupos ajudam a reduzir explicações concorrentes. A conclusão causal depende da qualidade desse desenho e das condições observadas. Ao avaliar o alcance do estudo, confira a amostra, a validade da medida, o tamanho e a incerteza do efeito e a convergência com outras pesquisas. Sob a hipótese nula e os pressupostos do teste, o valor-p informa a probabilidade de observar uma estatística tão ou mais extrema que a observada. A magnitude do efeito requer estimativa própria. Pesquisas com pessoas exigem atenção a consentimento, privacidade e tratamento ético dos participantes."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "Duas explicações para uma associação",
      enunciado: "Uma turma que dormiu mais obteve maior pontuação num teste de atenção. Os estudantes também fizeram o teste mais cedo.",
      explicacao: "O horário e outras condições podem estar associados ao sono e ao desempenho. A observação sustenta uma associação no grupo estudado. Um experimento sobre o horário, com boas medidas e alocação adequada, responderia a outra pergunta; uma conclusão sobre o efeito do sono dependeria do delineamento correspondente."
    },
    {
      tipo: "texto",
      titulo: "4. Como dialogar com a teologia reformada",
      paragrafos: [
        "Gênesis 1:26–27 e Westminster IV.2 situam a dignidade humana na criação à imagem de Deus. Essa afirmação orienta o modo de tratar participantes, de falar sobre vulnerabilidades e de considerar a responsabilidade. As Escrituras tratam ainda de culpa, graça e vocação, perguntas que ultrapassam a medida de um comportamento. Resultados psicológicos podem informar como uma situação se apresenta, que circunstâncias influenciam respostas e onde uma intervenção deve ser avaliada. Uma leitura responsável examina as evidências e as premissas antropológicas de cada afirmação."
      ]
    },
    {
      tipo: "atividade",
      id: "cg07-u1-a1",
      titulo: "Diferencie correlação de causalidade",
      enunciado: "Em duas turmas, os alunos que revisaram a matéria em grupo obtiveram notas mais altas.",
      itens: [
        "Indique o desenho compatível com a descrição.",
        "Proponha uma explicação concorrente.",
        "Diga que evidência fortaleceria uma inferência causal."
      ],
      resposta: "O enunciado descreve uma associação. Alunos com preparo prévio maior podem ter escolhido mais frequentemente o estudo em grupo. Comparar condições com alocação adequada, conteúdo equivalente e medida comum ajudaria a estimar o efeito da estratégia."
    },
    {
      tipo: "atividade",
      id: "cg07-u1-a2",
      titulo: "Escolha perguntas para escolas distintas",
      enunciado: "Uma turma evita participar de debates mesmo depois de ler os textos.",
      itens: [
        "Formule uma pergunta coerente com o enfoque comportamental.",
        "Formule outra coerente com o enfoque cognitivo.",
        "Indique um dado para cada pergunta."
      ],
      resposta: "O enfoque comportamental pode perguntar o que acontece logo depois de alguém falar e observar essas consequências. O cognitivo pode perguntar como os alunos interpretam o risco de errar e comparar relatos e respostas a situações definidas. As duas perguntas recortam aspectos complementares."
    },
    {
      tipo: "atividade",
      id: "cg07-u1-a3",
      titulo: "Identifique os limites da afirmação",
      enunciado: "Um material afirma que um resultado estatisticamente significativo estabelece uma melhora importante para toda turma.",
      itens: [
        "Diferencie significância e magnitude.",
        "Diga o que precisa saber sobre a amostra.",
        "Formule uma conclusão proporcional."
      ],
      resposta: "O resultado precisa ser acompanhado por medida do tamanho e da incerteza do efeito. Examine quem participou, como as pessoas foram selecionadas e onde a pesquisa foi feita. Uma formulação proporcional descreve o efeito estimado e o grupo, deixando clara a dependência do método."
    }
  ],
  fontes: [
    {
      id: "openstax-psychology-2e",
      autor: "Rose M. Spielman; William J. Jenkins; Marilyn D. Lovett",
      ano: "2020",
      titulo: "Psychology 2e",
      publicacao: "OpenStax, Rice University",
      url: "https://openstax.org/books/psychology-2e/pages/1-introduction",
      idioma: "en",
      acesso: "livre",
      nota: "Capítulos 1–2. Estude a história das escolas, os métodos de investigação, a validade das inferências e a ética.",
      tipo: "livro"
    },
    {
      id: "james-principles",
      autor: "William James",
      ano: "1890",
      titulo: "The Principles of Psychology, vol. I",
      publicacao: "Internet Archive",
      url: "https://archive.org/details/PrinciplesOfPsychologyVol1",
      idioma: "en",
      tipo: "obra-primaria",
      acesso: "livre",
      nota: "Fonte primária para a história da psicologia, especialmente os capítulos sobre hábito e atenção."
    },
    {
      id: "asa-declaracao-valores-p",
      autor: "American Statistical Association",
      ano: "2016",
      titulo: "Statement on Statistical Significance and P-Values — apresentação oficial",
      publicacao: "American Statistical Association",
      url: "https://www.amstat.org/docs/default-source/amstat-documents/p-valuestatement.pdf",
      idioma: "en",
      acesso: "livre",
      nota: "Consulte os princípios da ASA sobre incompatibilidade com o modelo, magnitude e limites do valor-p.",
      tipo: "documento"
    },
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
      nota: "Leia Gênesis 1:26–27 no relato da criação."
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
      nota: "Consulte IV.2 e IX para situar criação, condição humana e responsabilidade."
    }
  ],
  atualizadoEm: "2026-12-12"
};
