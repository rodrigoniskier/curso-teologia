import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg02-u4-complemento-nominal-e-agente-da-passiva",
  disciplina: "CG02",
  unidade: 4,
  titulo: "Termos acessórios da oração",
  objetivo: "Identificar o complemento nominal e o agente da passiva, distingui-los de adjuntos e objetos e avaliar o que as construções explicitam sobre participantes e relações de sentido.",
  topicosCobertos: [
    "Complemento nominal e o agente da passiva"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Que palavra o termo preposicionado completa?",
      paragrafos: [
        "Compare «A comissão obedeceu às normas» com «A obediência às normas orientou a decisão». No primeiro caso, «às normas» liga-se ao verbo «obedeceu». No segundo, liga-se ao substantivo «obediência». Essa diferença explica por que o primeiro é complemento verbal e o segundo é complemento nominal, apesar da preposição e do referente em comum.",
        "A ementa reúne complemento nominal e agente da passiva sob o título «Termos acessórios da oração». Na classificação tradicional adotada para a análise desta aula, eles são termos integrantes. O título oficial indica a unidade no programa. O critério para classificar cada termo é a função que ele exerce na construção."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Complemento nominal",
      paragrafos: [
        "O complemento nominal liga-se por preposição a um substantivo, adjetivo ou advérbio e explicita uma relação selecionada pelo núcleo. Observe «a solicitação de ajuda», «fiel ao compromisso» e «independentemente do resultado». Nestes exemplos, os complementos dependem, respectivamente, do substantivo «solicitação», do adjetivo «fiel» e do advérbio «independentemente».",
        "Compare «a leitura do relatório» e «o relatório da comissão». Na primeira expressão, «do relatório» indica o texto lido e integra a relação expressa por «leitura». Na segunda, «da comissão» identifica o relatório por vínculo ou autoria e funciona como adjunto adnominal. Em «a crítica dos alunos», o contexto pode indicar autoria da crítica ou que os alunos foram criticados. Uma revisão pode explicitar a leitura com «a crítica feita pelos alunos» ou «a crítica dirigida aos alunos»."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Agente da passiva",
      paragrafos: [
        "Em «O parecer foi aprovado pelo Conselho», o sujeito «o parecer» recebe a ação. O grupo «pelo Conselho» indica quem a pratica e funciona como agente da passiva. Na ativa correspondente, «O Conselho aprovou o parecer», o antigo agente passa a sujeito, e o termo que era sujeito da passiva passa a objeto direto. A comparação das duas versões oferece um teste de análise.",
        "Em «O parecer foi aprovado ontem», a passiva omite o agente. «Ontem» é uma indicação temporal. A frase afirma a aprovação, mas o contexto precisará fornecer informação adicional para identificar quem aprovou. Em uma ata ou interpretação, mantenha essa distinção entre o que a estrutura diz e o que o leitor infere."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "A mesma preposição pode marcar outra função",
      enunciado: "Compare «Os documentos foram enviados pelos responsáveis» e «Os documentos foram enviados pelos Correios».",
      explicacao: "Na primeira frase, «pelos responsáveis» indica quem enviou. Na segunda, quando a frase descreve o meio utilizado pelo remetente, «pelos Correios» exprime meio. Se o contexto atribuísse à empresa a ação de enviar, a análise poderia mudar. Examine o participante e a construção antes de classificar."
    },
    {
      tipo: "atividade",
      id: "cg02-u4-a1",
      titulo: "Localize o núcleo que recebe complemento",
      enunciado: "Compare «confiou no parecer», «a confiança no parecer» e «o parecer da equipe».",
      itens: [
        "Identifique o núcleo de que depende cada grupo preposicionado.",
        "Classifique os termos.",
        "Explique que leitura atribui a «da equipe»."
      ],
      resposta: "«No parecer» é complemento verbal de «confiou» na primeira expressão e complemento nominal de «confiança» na segunda. «Da equipe» é adjunto adnominal de «parecer» na leitura em que identifica quem o emitiu."
    },
    {
      tipo: "atividade",
      id: "cg02-u4-a2",
      titulo: "Identifique participante e circunstância",
      enunciado: "Analise «O documento foi assinado pelos oficiais na segunda-feira».",
      itens: [
        "Encontre sujeito e agente da passiva.",
        "Identifique a circunstância.",
        "Passe para a voz ativa."
      ],
      resposta: "O sujeito é «o documento», o agente da passiva é «pelos oficiais» e «na segunda-feira» indica tempo. Na ativa, «Os oficiais assinaram o documento na segunda-feira»."
    },
    {
      tipo: "atividade",
      id: "cg02-u4-a3",
      titulo: "Reescreva uma ambiguidade nominal",
      enunciado: "Em «A avaliação dos estudantes já foi destacada», o contexto é insuficiente para saber se os estudantes avaliaram ou foram avaliados.",
      itens: [
        "Produza uma versão para cada leitura.",
        "Preserve o fato de a avaliação ter sido destacada.",
        "Explique qual informação continua implícita."
      ],
      resposta: "«A avaliação realizada pelos estudantes já foi destacada» explicita os estudantes como avaliadores. «A avaliação aplicada aos estudantes já foi destacada» explicita quem foi avaliado. Nenhuma das duas identifica quem destacou a avaliação."
    }
  ],
  fontes: [
    {
      id: "ciber-termos-oracao",
      autor: "F. V. Peixoto da Fonseca",
      ano: "1999",
      titulo: "Essência, integrantes e acessórios da oração",
      publicacao: "Ciberdúvidas da Língua Portuguesa / Iscte",
      url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/essencia-integrantes-e-acessorios-da-oracao/3588",
      idioma: "pt",
      acesso: "livre",
      nota: "Consulte a classificação tradicional do complemento nominal e do agente da passiva como termos integrantes.",
      tipo: "artigo"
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
      nota: "Aula 9, sobre complementos selecionados pelo núcleo e contraste com adjuntos.",
      tipo: "curso"
    }
  ],
  atualizadoEm: "2026-12-12"
};
