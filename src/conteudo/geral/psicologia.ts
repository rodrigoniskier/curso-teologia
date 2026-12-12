import type { Verbete } from '../../tipos';

export const psicologia: Verbete = {
  id: 'cg07-psicologia',
  disciplina: 'CG07',
  unidade: 1,
  titulo: 'Psicologia Geral',
  subtitulo: 'O problema não é a psicologia — é a distância entre o que ela estabeleceu e o que circula em nome dela',
  objetivo:
    'Ao final, você saberá avaliar uma afirmação psicológica antes de repeti-la, entenderá o que foi a crise de replicação e por que ela é um mérito da disciplina, reconhecerá em cada grande escola o que ela acertou e onde extrapolou, saberá por que a tradição reformada tem um recurso próprio para o problema entre causa e responsabilidade, e terá um critério pastoral para o encaminhamento.',
  atualizadoEm: '2026-08-16',
  verMais: ['tp03-aconselhamento', 'cg06-metodologia', 'ts02-imagem-de-deus'],
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Três afirmações que circulam em livros cristãos, em púlpitos e em cursos de liderança: que usamos apenas dez por cento do cérebro; que cada pessoa tem um estilo de aprendizagem, visual ou auditivo, e ensinar fora dele não funciona; que a raiz do problema, no fundo, é a baixa autoestima.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'As três soam científicas. Nenhuma das três sobrevive ao exame. E o dado que interessa não é que sejam falsas: é que **todas as três chegaram ao púlpito com a autoridade de ciência**, sem que ninguém no caminho tivesse meios de conferir.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Daí a razão de um seminarista estudar psicologia, que não é adquirir técnica de aconselhamento — isso é assunto de outra disciplina. É conseguir distinguir o que a pesquisa estabeleceu do que circula em nome dela. Quem repete do púlpito uma afirmação desmentida gasta, num assunto secundário, a credibilidade de que vai precisar em assuntos que não são.',
    },
    {
      tipo: 'secao',
      titulo: 'Como ler uma afirmação psicológica',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Não é preciso ser pesquisador para aplicar quatro perguntas que eliminam a maior parte do lixo.',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        'Isto é correlação ou causa? Que pessoas religiosas vivam mais não significa que a religião prolongue a vida — pode ser que quem frequenta a igreja beba menos, ou que quem está mais doente saia menos de casa. A distinção parece óbvia enunciada assim e é ignorada quase sempre.',
        'Quem foi medido, e quantos? Um efeito encontrado em quarenta universitários de um país rico não é um fato sobre o ser humano. Boa parte da psicologia clássica foi construída sobre esse tipo de amostra.',
        'De que tamanho é o efeito? Sob a hipótese nula e os pressupostos do teste, o valor-p expressa a probabilidade de obter uma estatística tão ou mais extrema que a observada. O tamanho, a incerteza e a importância prática do efeito precisam de avaliação própria.',
        'Alguém repetiu o experimento? Um estudo fornece evidência nas condições em que foi realizado. Replicações independentes e a convergência entre métodos ajudam a avaliar até onde o achado se sustenta.',
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'A quarta pergunta merece parágrafo próprio, porque a resposta a ela sacudiu a disciplina inteira na última década.',
    },
    {
      tipo: 'secao',
      titulo: 'A crise de replicação, e por que ela conta a favor',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando pesquisadores se organizaram para repetir experimentos famosos de psicologia, uma parcela grande não se sustentou. Achados que estavam em manuais, em palestras populares e em livros de autoajuda simplesmente não reapareceram quando o experimento foi refeito com mais gente e com o método declarado de antemão.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'As causas, na maior parte, não foram fraude. Foram amostras pequenas demais para o efeito que se buscava; a preferência das revistas por resultados positivos e surpreendentes, que faz o achado nulo nunca ser publicado; e a liberdade de decidir depois dos dados como analisá-los, que permite encontrar padrão em ruído sem que ninguém minta.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Um crítico apressado usaria isso para descartar a disciplina inteira. Seria um erro de leitura, e vale dizer por quê: **foi a própria psicologia que descobriu e publicou o problema**, e depois mudou suas práticas — registro prévio das hipóteses, amostras maiores, dados abertos. Uma área que expõe as próprias fragilidades e reforma seu método está funcionando, não fracassando. É um padrão que a igreja faria bem em invejar antes de ironizar.',
    },
    {
      tipo: 'definicao',
      termo: 'Psicologia',
      texto:
        'Estudo empírico do comportamento e dos processos mentais — percepção, memória, emoção, aprendizagem, desenvolvimento, relação social. Empírico significa que suas afirmações se submetem a observação e medida, e que uma afirmação impossível de contrariar por evidência nenhuma está fora do seu campo, por mais verdadeira que possa ser. É descrição de mecanismo; e descrição de mecanismo, por completa que seja, não decide sozinha o que uma pessoa é nem o que ela deve.',
    },
    {
      tipo: 'secao',
      titulo: 'As escolas: o que cada uma viu e onde extrapolou',
    },
    {
      tipo: 'lista',
      itens: [
        'Psicanálise. Viu que boa parte do que nos move não está sob inspeção consciente — o que a Escritura já dizia ao afirmar que o coração é enganoso e que ninguém conhece os próprios erros. Extrapolou ao construir um aparato interpretativo que explica qualquer resultado: se o paciente concorda, confirma; se discorda, é resistência. Uma teoria que nenhum fato pode contrariar deixou de fazer afirmação sobre o mundo.',
        'Comportamentalismo. Viu que ambiente, hábito e consequência moldam conduta muito mais do que se supunha — algo que qualquer pai e qualquer pastor de fato observam. Extrapolou ao tratar a vida interior como irrelevante ou inexistente, o que torna a própria fala do teórico um comportamento condicionado como outro qualquer, e o argumento se dissolve.',
        'Psicologia humanista. Viu que sentido, propósito e dignidade não são supérfluos, e recuperou a pessoa inteira contra a redução mecânica. Extrapolou ao tomar o próprio eu como medida e a autorrealização como fim, o que remove justamente a instância diante da qual a vida faz sentido.',
        'Terapia cognitivo-comportamental. Viu que o que se crê sobre uma situação medeia o que se sente diante dela, e que hábitos de pensamento podem ser identificados e mudados. É a abordagem com mais evidência de eficácia hoje, e merece uma nota: há uma convergência notável entre isso e o que os puritanos sustentavam ao insistir que os afetos seguem o juízo que a mente faz do objeto — a análise de Edwards sobre as afeições religiosas parte de uma intuição vizinha, três séculos antes.',
        'Neurociência. Viu que a vida mental é corporal, o que a antropologia bíblica nunca negou — o ser humano é criatura de pó animada por Deus, e não alma aprisionada. Extrapola quando conclui que descrever o mecanismo dispensa a pergunta pelo sentido: saber que região do cérebro se ativa na compaixão não diz se compadecer-se é dever.',
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Repare no padrão. Em cada caso, o que a escola **viu** costuma ser real e verificável, e o problema aparece quando o achado vira teoria total do ser humano. É a diferença entre dizer que o hábito molda a conduta e dizer que a pessoa é apenas o conjunto de seus hábitos.',
    },
    {
      tipo: 'secao',
      titulo: 'Onde a teologia realmente entra',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Não é no laboratório. A tentação de um portal confessional seria disputar resultados experimentais com argumentos bíblicos, e isso é má teologia e má ciência ao mesmo tempo.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A teologia entra na antropologia implícita. Toda escola carrega uma resposta não examinada à pergunta sobre o que é um ser humano: um feixe de pulsões, um repertório de respostas condicionadas, um eu que se realiza, um cérebro. A Escritura responde outra coisa — imagem de Deus, portanto de dignidade não negociável; caído, portanto realmente torto e não apenas mal ajustado; responsável, portanto interpelável; corporal, portanto sujeito a química e a cansaço; e destinado, portanto avaliado por um fim que não é ele mesmo.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Isso não contradiz nenhum experimento. Contradiz a conclusão de que o experimento, sozinho, respondeu à pergunta.',
    },
    {
      tipo: 'controversia',
      titulo: 'Se o comportamento tem causa, o que resta da responsabilidade',
      posicoes: [
        {
          escola: 'Causa explica e não desculpa',
          sintese:
            'Conhecer a origem de uma disposição — genética, história familiar, dependência química — descreve como ela se formou, e não anula o dever de responder por ela. Preserva a interpelação sem a qual não há arrependimento nem mudança. O risco é virar dureza que ignora diferenças reais de capacidade, tratando como escolha o que, em certos quadros, não está sob controle.',
        },
        {
          escola: 'Responsabilidade graduada',
          sintese:
            'A culpabilidade varia com a capacidade efetiva no momento — a mesma tradição que julga um menor de modo diverso de um adulto reconhece que condições diminuem a imputação. É o que a prática judicial e a prática pastoral já fazem. O risco é a graduação se expandir até que ninguém responda por nada, com cada falha recebendo uma causa que a explica de antemão.',
        },
        {
          escola: 'Determinismo estrito',
          sintese:
            'Se toda ação tem causa suficiente anterior, culpa é ilusão útil e a linguagem moral deveria ser substituída pela terapêutica. Tem a favor a consistência com uma visão inteiramente causal do mundo. Contra si, o fato de que quem sustenta a tese continua responsabilizando quem lhe faz mal — e de que a própria tese, sendo ela mesma um efeito de causas, perderia o estatuto de conclusão racional.',
        },
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Vale notar que a tradição reformada chega a esta discussão com um recurso que raramente percebe ter. Ela já sustenta, ao mesmo tempo, que a vontade do pecador está de tal modo inclinada que ele não consegue por si escolher o bem, **e** que ele é inteiramente responsável pelo que faz. Isto é, ela nunca fez a responsabilidade depender da capacidade de agir de outro modo. Quem foi formado nessa tradição não precisa se assustar com a descoberta de que escolhas têm causas: essa nunca foi a base sobre a qual a responsabilidade estava assentada.',
    },
    {
      tipo: 'pastoral',
      texto:
        'A aplicação mais urgente é o sofrimento mental, e há dois erros que causam dano concreto. O primeiro é espiritualizar tudo: tratar depressão como falta de fé, pânico como falta de confiança, e prescrever mais oração a quem precisa também de tratamento. Quem faz isso entrega a alguém que está se afogando uma exortação a nadar melhor, e acrescenta culpa ao que já era peso. O segundo é o oposto: medicalizar tudo, transformar todo pecado em sintoma e retirar da pessoa a única coisa que a manteria capaz de mudar, que é ser tratada como agente. Entre os dois, o que se pede do pastor não é diagnóstico — ele não é competente para isso e fingir que é já é o erro. Pede-se que ele conheça os próprios limites, que saiba encaminhar sem tratar o encaminhamento como derrota espiritual, e que continue fazendo o que só ele faz: estar presente, ministrar a Palavra e os sacramentos, e não sumir enquanto o tratamento acontece. Um irmão em tratamento continua sendo membro da igreja, não caso transferido.',
    },
    {
      tipo: 'lista',
      itens: [
        'Antes de citar um dado psicológico num sermão, verifique se ele veio de pesquisa ou de repetição. Se você não sabe de onde veio, não é dado — é boato com jaleco.',
        'Ao ouvir que um estudo "provou" algo sobre o ser humano, pergunte quantas pessoas foram medidas e se alguém repetiu. As duas perguntas eliminam a maior parte das alegações.',
        'Ao avaliar uma escola psicológica, separe o que ela observou do que ela concluiu sobre a natureza humana. O primeiro costuma ser aproveitável mesmo quando o segundo é inaceitável.',
        'Ao aconselhar alguém em sofrimento persistente, pergunte sobre sono, apetite e pensamentos de morte antes de qualquer diagnóstico espiritual. Não é invasão da competência médica: é reconhecer quando ela é necessária.',
        'Ao encaminhar, continue acompanhando. O encaminhamento que vira despedida ensina ao irmão que ele deixou de pertencer.',
      ],
    },
  ],
  fontes: [
    {
      id: 'asa-declaracao-valores-p',
      autor: 'American Statistical Association',
      ano: '2016',
      titulo: 'Statement on Statistical Significance and P-Values — apresentação oficial',
      publicacao: 'American Statistical Association',
      url: 'https://www.amstat.org/docs/default-source/amstat-documents/p-valuestatement.pdf',
      idioma: 'en',
      tipo: 'documento',
      acesso: 'livre',
      nota: 'Comunicado institucional que apresenta os seis princípios da declaração sobre significância estatística e interpretação dos valores-p.',
    },
    {
      id: 'james-principles',
      autor: 'William James',
      ano: '1890',
      titulo: 'The Principles of Psychology, vol. I',
      publicacao: 'Internet Archive',
      url: 'https://archive.org/details/PrinciplesOfPsychologyVol1',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'O tratado que estabeleceu a psicologia como disciplina no mundo de língua inglesa, escrito por alguém que ainda argumentava como filósofo — e por isso trata explicitamente das questões que a psicologia posterior passou a pressupor sem discutir, como a natureza do eu e da vontade. Domínio público.',
    },
    {
      id: 'james-varieties',
      autor: 'William James',
      ano: '1902',
      titulo: 'The Varieties of Religious Experience: A Study in Human Nature',
      publicacao: 'Internet Archive',
      url: 'https://archive.org/details/thevarieties00jameuoft',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'As conferências Gifford que fundaram a psicologia da religião. James examina conversões, misticismo e santidade com simpatia e sem reduzi-los a patologia — mas avaliando-os pelos frutos, o que é ao mesmo tempo o seu mérito e o seu limite para uma leitura reformada. É a fonte primária de CG62. Domínio público.',
    },
    {
      id: 'edwards-afeicoes',
      autor: 'Jonathan Edwards',
      ano: '1746',
      titulo: 'A Treatise Concerning Religious Affections',
      publicacao: 'Internet Archive',
      url: 'https://archive.org/details/treatiseconcerni1746edwa',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'Análise minuciosa da vida afetiva feita um século e meio antes de a psicologia existir, e com uma tese vizinha à da terapia cognitiva: as afeições seguem o juízo que a mente faz do objeto. Serve aqui como demonstração de que a tradição não chegou desarmada a este assunto. Domínio público.',
    },
    {
      id: 'cfw-ipib',
      autor: 'Assembleia de Westminster',
      ano: '1647',
      titulo: 'Confissão de Fé de Westminster',
      publicacao: 'Igreja Presbiteriana Independente do Brasil',
      url: 'https://ipib.org.br/confissao-de-fe-de-westminster/',
      idioma: 'pt',
      tipo: 'documento',
      acesso: 'livre',
      nota: 'O capítulo IX, do livre-arbítrio, é o texto que sustenta simultaneamente a incapacidade da vontade caída e a responsabilidade integral do pecador — o recurso que a tradição traz para a controvérsia sobre causa e culpa discutida aqui.',
    },
    {
      id: 'boston-fourfold',
      autor: 'Thomas Boston',
      ano: '1720',
      titulo: 'Human Nature in Its Fourfold State',
      publicacao: 'Internet Archive',
      url: 'https://archive.org/details/humannatureinits00bostuoft',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'Antropologia teológica em quatro estados, útil aqui como contraponto: expõe de forma sistemática a resposta que a tradição dá à pergunta sobre o que é o ser humano, que é onde a teologia de fato disputa com as escolas psicológicas. Domínio público.',
    },
    {
      id: 'calvino-institutas',
      autor: 'João Calvino',
      ano: '1559',
      titulo: 'Institutes of the Christian Religion (trad. Beveridge)',
      publicacao: 'Christian Classics Ethereal Library',
      url: 'https://www.ccel.org/ccel/calvin/institutes.all.html',
      idioma: 'en',
      tipo: 'obra-primaria',
      acesso: 'livre',
      nota: 'A abertura do Livro I sustenta que o conhecimento de Deus e o conhecimento de si mesmo estão entrelaçados e que nenhum dos dois se completa sozinho — a formulação clássica do motivo pelo qual a teologia não pode ser indiferente à pergunta psicológica. Hospedado na CCEL, que recusa IPs de nuvem: a auditoria automática não confirma daqui, mas o endereço abre normalmente no navegador.',
    },
  ],
};
