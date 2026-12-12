import type { Verbete } from '../../tipos';

export const canonAT: Verbete = {
  id: 'te01-canon-at',
  disciplina: 'TE01',
  unidade: 5,
  titulo: 'A Formação do Cânon do Antigo Testamento',
  subtitulo: 'A organização dos livros, os testemunhos antigos e o que as igrejas reconhecem como Escritura',
  objetivo:
    'Ao final, você saberá a diferença entre canonicidade e reconhecimento, a estrutura tríplice do cânon hebraico e o que ela implica, por que os antilegômenas foram discutidos, e qual é de fato o argumento reformado contra os apócrifos.',
  atualizadoEm: '2026-12-12',
  verMais: ['ts01-inspiracao', 'te12-hermeneutica'],
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A objeção chega quase sempre na mesma forma: a Bíblia é o resultado de concílios que escolheram alguns livros e descartaram outros, logo o cânon é uma decisão eclesiástica e a autoridade real está na Igreja, não no texto. Se isso for verdade, a doutrina da suficiência da Escritura desaba, porque quem escolheu o critério está acima do escolhido.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A resposta não é negar que houve reconhecimento histórico — houve, e foi gradual. É observar que a pergunta confunde duas coisas distintas.',
    },
    { tipo: 'secao', titulo: 'Canonicidade e reconhecimento', nivel: 2 },
    {
      tipo: 'termo',
      termo: 'Canonicidade',
      texto:
        'A propriedade que um livro tem de ser Palavra de Deus. Decorre da inspiração e é anterior a qualquer decisão humana: um livro é canônico no instante em que é escrito, porque procede de Deus. Ninguém a confere.',
    },
    {
      tipo: 'termo',
      termo: 'Reconhecimento (recepção)',
      texto:
        'O ato pelo qual o povo de Deus identifica e recebe como Escritura aquilo que já é Escritura. É histórico, gradual e falível em seu processo, ainda que providencialmente conduzido. A Igreja não constitui o cânon; ela o atesta.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A analogia clássica é a de Bavinck: o cânon não é como uma lei promulgada por uma assembleia, mas como uma lei da natureza descoberta por cientistas. A gravidade não passou a existir quando Newton a formulou, e não seria menos real se ele tivesse errado. A pergunta "quem decidiu?" pressupõe o modelo errado desde a primeira palavra.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Os testemunhos judaicos antigos documentam listas, modos de agrupar os livros e discussões sobre escritos específicos. As fontes disponíveis deixam sem comprovação a hipótese de uma assembleia judaica que tenha fixado por votação a lista completa do Antigo Testamento.',
    },
    { tipo: 'secao', titulo: 'A estrutura tríplice', nivel: 2 },
    {
      tipo: 'paragrafo',
      texto:
        'O cânon hebraico organiza-se em três seções. Sua ordem ajuda a perceber a função de cada conjunto na leitura judaica.',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        'Torá (Lei) — os cinco livros de Moisés, que ocupam o primeiro lugar no arranjo judaico.',
        'Nevi\'im (Profetas) — divididos em anteriores (Josué a Reis, que nós chamamos de históricos) e posteriores (Isaías, Jeremias, Ezequiel e os Doze).',
        'Ketuvim (Escritos) — Salmos, Provérbios, Jó, os cinco rolos festivos, Daniel, Esdras-Neemias e Crônicas.',
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'As iniciais dessas três palavras formam o acrônimo TaNaK, o nome judaico das Escrituras. Em Lucas 24.44, Jesus menciona a Lei de Moisés, os Profetas e os Salmos. É plausível ler Salmos como referência aos Escritos. A passagem trata do cumprimento das Escrituras em Jesus e deixa em aberto a relação completa de livros do terceiro grupo.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Lucas 11.51 tem sido lido como possível alusão a uma sequência que começa em Gênesis e termina em Crônicas. Abel morre em Gênesis 4, e 2 Crônicas 24 relata a morte de Zacarias no templo. Crônicas encerra o Tanak em muitos arranjos. A alusão depende da identificação de Zacarias e da ordem pressuposta. Josefo, em Contra Apião I.8, oferece outro tipo de testemunho. Ele menciona vinte e dois livros, sem enumerar cada título.',
    },
    { tipo: 'secao', titulo: 'Os antilegômenas: os livros discutidos', nivel: 2 },
    {
      tipo: 'termo',
      termo: 'Antilegômenas',
      texto:
        'Literalmente “os contestados”. Na discussão do Antigo Testamento, o termo descreve escritos cujo estatuto foi debatido nas fontes judaicas. Cada fonte deve ser examinada para identificar quais livros e que tipo de dificuldade estavam em questão.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A Mishná, em Yadayim 3.5, registra posições diferentes sobre Eclesiastes e Cântico dos Cânticos. A discussão sobre tornar as mãos impuras usa linguagem ritual ligada ao estatuto dos livros. Rabi Akiva, no mesmo texto, defende a santidade de Cântico. Convém ler a fonte antes de atribuir uma razão única ao debate.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'As tradições relacionadas a Jâmnia, ou Yavne, são evidência de debate rabínico. Uma votação que tivesse definido a lista completa do cânon exigiria evidência além da que esses relatos oferecem.',
    },
    { tipo: 'secao', titulo: 'Os apócrifos, e qual é realmente o argumento', nivel: 2 },
    {
      tipo: 'controversia',
      titulo: 'Os livros deuterocanônicos pertencem ao Antigo Testamento?',
      posicoes: [
        {
          escola: 'Roma (definido em Trento, 1546)',
          sintese:
            'Tobias, Judite, Sabedoria, Eclesiástico, Baruque e 1–2 Macabeus, bem como as partes adicionais de Ester e Daniel, são canônicos na tradição católica. O decreto de Trento apresenta a lista e recebe os livros com todas as partes conforme o uso da Igreja e a Vulgata.',
        },
        {
          escola: 'Ortodoxia oriental',
          sintese:
            'A tradição ortodoxa dá lugar central à Septuaginta. A Orthodox Church in America, por exemplo, descreve esses escritos como parte canônica do Antigo Testamento recebido na tradição ortodoxa.',
        },
        {
          escola: 'Reforma',
          sintese:
            'Westminster distingue esses escritos do conjunto reconhecido no cânon hebraico. Romanos 3.2 orienta a atenção para Israel como povo a quem os oráculos de Deus foram confiados. A recepção judaica, o uso do Antigo Testamento por Cristo e pelos apóstolos e a tradição cristã são testemunhos a investigar. Uma alusão literária, isolada, tem valor diferente de uma atribuição explícita de autoridade.',
        },
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Esses livros têm valor histórico e literário. 1 Macabeus, por exemplo, é uma fonte para a revolta macabeia e a formação da dinastia hasmoneia. Westminster permite o uso que se faz de outros escritos humanos. Trento, por sua vez, atribui caráter canônico aos livros que enumera. Os dois documentos oferecem evidência direta de como as respectivas tradições os recebem.',
    },
    {
      tipo: 'citacao',
      autor: 'Confissão de Fé de Westminster',
      obra: 'Capítulo I, § 3',
      fonteId: 'cfw-ipib',
      texto:
        'Os livros geralmente chamados apócrifos, não sendo de inspiração divina, não fazem parte do cânon da Escritura e, portanto, não são de autoridade alguma na Igreja de Deus, nem devem ser aprovados ou usados senão como quaisquer outros escritos humanos.',
    },
    { tipo: 'secao', titulo: 'A doutrina', nivel: 2 },
    {
      tipo: 'definicao',
      termo: 'Cânon do Antigo Testamento',
      texto:
        'É a coleção dos livros que, por procederem da inspiração de Deus, são Escritura Sagrada — sendo a canonicidade propriedade intrínseca que decorre da origem divina, e não estatuto conferido por decisão eclesiástica. A Igreja não constituiu o cânon: reconheceu-o, num processo histórico gradual e providencialmente conduzido, no qual os livros já recebidos como Palavra de Deus por Israel, a quem foram confiados os oráculos divinos, e atestados como tais por Cristo e pelos apóstolos, foram identificados e distinguidos dos demais escritos — inclusive dos apócrifos, que, sendo de valor histórico e literário mas não de inspiração divina, não pertencem ao cânon nem têm autoridade doutrinária na Igreja.',
    },
    {
      tipo: 'pastoral',
      texto:
        'Este verbete costuma ser lido por quem foi confrontado com a objeção e ficou sem resposta. Vale ter clara a resposta curta: se a Igreja tivesse criado o cânon, ela estaria acima da Escritura, e o cristão deveria obedecer à Igreja. Como ela o reconheceu, a Escritura permanece acima dela, e a própria Igreja está sujeita ao que reconheceu. Toda a diferença entre as duas cristandades ocidentais passa por essa distinção. E há um alcance mais simples, para quem apenas lê a Bíblia: você não está diante de uma antologia que alguém montou por conveniência política. Está diante de livros que o povo de Deus reconheceu, ao longo de séculos, como tendo a voz do seu Autor — do mesmo modo que se reconhece a voz de alguém conhecido ao telefone, sem precisar de um perito que a certifique.',
    },
  ],
  fontes: [
    {
      id: 'cfw-ipib',
      autor: 'Assembleia de Westminster',
      ano: '1647',
      titulo: 'Confissão de Fé de Westminster, cap. I, §§ 2-3',
      publicacao: 'Igreja Presbiteriana Independente do Brasil',
      url: 'https://ipib.org.br/confissao-de-fe-de-westminster/',
      idioma: 'pt',
      tipo: 'documento',
      acesso: 'livre',
      nota: 'O § 2 lista os 66 livros; o § 3 trata dos apócrifos com a moderação citada acima.',
    },
    {
      id: 'calvino-institutas',
      autor: 'João Calvino',
      ano: '1559',
      titulo: 'Institutes of the Christian Religion — Livro I, caps. 7-8',
      publicacao: 'Christian Classics Ethereal Library (CCEL)',
      url: 'https://www.ccel.org/ccel/calvin/institutes.all.html',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'Calvino trata da autoridade da Escritura contra a pretensão de que ela dependa do juízo da Igreja — o argumento central deste verbete.',
    },
    {
      id: 'schaff-hcc2',
      autor: 'Philip Schaff',
      ano: '1885',
      titulo: 'History of the Christian Church, vol. II — sobre o cânon',
      publicacao: 'CCEL',
      url: 'https://www.ccel.org/ccel/schaff/hcc2.all.html',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'Schaff documenta o processo histórico de reconhecimento com as fontes primárias à vista. Domínio público.',
    },
    {
      id: 'bavinck-gd1',
      autor: 'Herman Bavinck',
      ano: '1895',
      titulo: 'Gereformeerde Dogmatiek, Deel 1 — sobre o cânon',
      publicacao: 'DBNL',
      url: 'https://www.dbnl.org/tekst/bavi002gere01_01/',
      idioma: 'nl',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'É de Bavinck a analogia entre o reconhecimento do cânon e a descoberta de uma lei natural, usada acima.',
    },
    {
      id: 'josefo-contra-apiao-1',
      autor: 'Flávio Josefo',
      titulo: 'Against Apion, Livro I, seção 8',
      publicacao: 'Project Gutenberg',
      url: 'https://www.gutenberg.org/files/2849/2849-h/2849-h.htm',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'Tradução de William Whiston. Procure a seção 8 do Livro I para conferir os grupos e a contagem de vinte e dois livros.',
    },
    {
      id: 'mishnah-yadayim-3-5',
      autor: 'Tradição rabínica',
      titulo: 'Mishná, Yadayim 3:5',
      publicacao: 'Sefaria',
      url: 'https://www.sefaria.org/Mishnah_Yadayim.3.5',
      idioma: 'he',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'Fonte primária sobre a discussão acerca de Eclesiastes e Cântico dos Cânticos. O portal oferece o texto hebraico e versões em inglês na área de traduções.',
    },
    {
      id: 'trento-decreto-escrituras',
      autor: 'Concílio de Trento',
      ano: '1546',
      titulo: 'Decreto sobre as Escrituras Canônicas, sessão IV',
      publicacao: 'Wikisource',
      url: 'https://en.wikisource.org/wiki/Canons_and_Decrees_of_the_Council_of_Trent/Session_IV/Canonical_Scriptures',
      idioma: 'en',
      tipo: 'documento',
      acesso: 'livre',
      nota: 'Decreto de 8 de abril de 1546, na tradução de Theodore Alois Buckley. Compare a lista e o parágrafo sobre os livros com todas as suas partes.',
    },
    {
      id: 'oca-canon-escritura',
      autor: 'Orthodox Church in America',
      titulo: 'Canon of Scripture',
      publicacao: 'Orthodox Church in America',
      url: 'https://www.oca.org/questions/scripture/canon-of-scripture',
      idioma: 'en',
      tipo: 'documento',
      acesso: 'livre',
      nota: 'A resposta institucional descreve como essa igreja recebe os livros do cânon mais amplo do Antigo Testamento.',
    },
  ],
};
