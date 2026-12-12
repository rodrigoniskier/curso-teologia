import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u14-escola-dominical",
  disciplina: "TP02",
  unidade: 14,
  titulo: "O pastor e a Escola Dominical",
  objetivo: "Planejar a parceria entre pastor e superintendente da Escola Dominical, organizar projetos de aprendizagem e estabelecer formação supervisionada para professores atuais e futuros.",
  topicosCobertos: [
    "Parceria com o superintendente da ED",
    "Escola dominical com projetos e organização",
    "Preparação de professores e futuros professores"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Descubra o que a escola precisa ensinar",
      paragrafos: [
        "No começo do semestre, a Escola Dominical tem quatro classes, mas falta um professor substituto e duas turmas estudam o mesmo assunto sem perceber. O superintendente pode ajustar a grade. O pastor e a liderança também precisam perguntar o que cada turma deve aprender, que continuidade existe entre os estudos e onde os professores precisam de apoio.",
        "Em Deuteronômio 6:4–9, o ensino da fé atravessa a vida do povo e das famílias. A Escola Dominical é uma forma organizada de apoiar essa formação. Em 2 Timóteo 2:1–2, Paulo orienta a transmitir o que aprendeu a pessoas fiéis que possam ensinar outras. A continuidade depende de selecionar, acompanhar e formar pessoas, além de preparar as aulas do próximo domingo."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Pastor e superintendente em parceria",
      paragrafos: [
        "Na IPB, o art. 83, alínea h, da Constituição atribui ao Conselho a supervisão da educação religiosa. Na organização local, uma divisão útil é envolver o pastor na orientação bíblica e doutrinária, o superintendente na coordenação de classes, materiais e escalas, e os professores na preparação e no acompanhamento dos alunos. Confirme com o Conselho os limites da atuação de cada um e que alterações precisam de sua aprovação.",
        "Em reunião periódica, pastor e superintendente podem comparar lacunas curriculares, faltas na escala, devolutivas dos professores e pedidos de apoio. Escolha ações, responsáveis e datas. Uma turma com perguntas recorrentes pode informar a escolha do próximo projeto de ensino. Uma classe que perdeu seu professor pode receber cobertura ao mesmo tempo que se prepara um substituto."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Organização de um projeto de ensino",
      paragrafos: [
        "Formule um objetivo por turma que possa ser observado. Ao final de um estudo de seis semanas, os alunos podem identificar o argumento principal de uma passagem e explicar uma aplicação coerente. Defina textos, sequência, calendário, materiais e um plano para ausências. Preveja acessibilidade, meios de participação e organização da sala. As escolhas didáticas podem variar conforme idade e experiência, preservando o propósito comum do ensino.",
        "Avalie aprendizagem com uma pergunta breve, uma recontagem da passagem ou uma atividade de aplicação. Use o que os alunos realmente conseguem explicar para ajustar o ensino. Registre também presença e disponibilidade de professores para acompanhar continuidade. Uma decisão posterior pode reduzir o número de temas e aprofundar os que ainda precisam de tempo."
      ]
    },
    {
      tipo: "texto",
      titulo: "4. Preparação de professores atuais e futuros",
      paragrafos: [
        "A formação inicia com critérios claros de fé, caráter e aptidão para ensinar, combinados com a liderança competente. Acompanhe um plano de estudo, permita que o futuro professor observe uma aula inteira, proponha que ensine um trecho sob supervisão e ofereça retorno específico. Depois, amplie responsabilidades gradualmente, com cobertura e revisão.",
        "Para quem já ensina, desenvolva uma prática regular de conversa sobre o texto, clareza da exposição, participação dos alunos e tratamento das dúvidas. Um retorno como «a turma conseguiu repetir o tema, mas ainda precisa mostrar onde ele aparece no texto» orienta a próxima aula. Um professor também pode servir como mentor de alguém em formação. O Breve Catecismo oferece um exemplo de sequência confessional que permite planejar revisões e conectar doutrina à vida."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u14-a1",
      titulo: "Divida as tarefas do próximo mês",
      enunciado: "Duas classes perderam seu professor por algumas semanas e a igreja iniciará uma série comum.",
      itens: [
        "Defina a contribuição do pastor e do superintendente.",
        "Diga quem deve preparar o ensino de cada turma.",
        "Indique como reportar a cobertura à liderança."
      ],
      resposta: "O pastor orienta o eixo bíblico e doutrinário. O superintendente organiza escala e recursos. Professores e substitutos adaptam a preparação à turma. Encaminhe à liderança o plano com responsáveis, datas e pontos que exigem deliberação."
    },
    {
      tipo: "atividade",
      id: "tp02-u14-a2",
      titulo: "Transforme um tema em projeto de aprendizagem",
      enunciado: "Uma turma estudará orações bíblicas por quatro semanas.",
      itens: [
        "Formule um objetivo verificável.",
        "Escolha uma evidência de compreensão.",
        "Preveja o que fazer se a turma não alcançar o objetivo."
      ],
      resposta: "A turma pode explicar, ao fim do período, duas petições observadas nos textos e aplicá-las em uma oração própria. Recolha respostas curtas e use os resultados para recuperar uma passagem ou rever sua forma de ensinar."
    },
    {
      tipo: "atividade",
      id: "tp02-u14-a3",
      titulo: "Forme um futuro professor",
      enunciado: "Uma pessoa demonstra interesse e sabe explicar um texto, mas ainda não conduziu uma turma com perguntas.",
      itens: [
        "Planeje observação e prática supervisionada.",
        "Defina o foco do retorno.",
        "Indique quando considerar ampliação da responsabilidade."
      ],
      resposta: "Combine observação de aula, preparação de um segmento e ensino assistido. Avalie fidelidade ao texto, clareza e escuta. Atribua novas tarefas depois de verificar a evolução e consultar a liderança responsável."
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
      nota: "Leia Deuteronômio 6:4–9 e 2 Timóteo 2:1–2 sobre formação e transmissão do ensino."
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
      nota: "Consulte a Constituição, art. 83, alínea h, sobre a supervisão da educação religiosa."
    },
    {
      id: "breve-catecismo",
      autor: "Assembleia de Westminster",
      ano: "1647",
      titulo: "O Breve Catecismo de Westminster",
      publicacao: "Igreja Presbiteriana do Brasil",
      url: "https://www.ipb.org.br/content/Arquivos/Breve_Catecismo_de_Westminster.pdf",
      idioma: "pt",
      tipo: "documento",
      acesso: "livre",
      nota: "Observe a sequência de perguntas sobre o que se deve crer e o dever que Deus requer, da pergunta 3 em diante."
    }
  ],
  atualizadoEm: "2026-12-12"
};
