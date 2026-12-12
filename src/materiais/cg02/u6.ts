import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg02-u6-concordancia-e-regencia",
  disciplina: "CG02",
  unidade: 6,
  titulo: "Concordância e regência",
  objetivo: "Aplicar concordância verbal e nominal e regência verbal e nominal à revisão de textos formais, justificando os ajustes a partir de estrutura e sentido.",
  topicosCobertos: [
    "Concordância verbal e nominal",
    "Regência verbal e nominal"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Localize o núcleo antes de revisar a concordância",
      paragrafos: [
        "Em «Faltam, no relatório, duas referências», «referências» é o núcleo do sujeito e controla o plural do verbo, embora apareça depois dele. Compare «Há duas referências no relatório». Com sentido de existir, «haver» é impessoal e fica no singular, inclusive em «Deve haver duas referências». Em «Devem existir duas referências», o verbo «existir» admite sujeito plural, e a locução concorda com ele.",
        "Na concordância nominal, determinantes e adjetivos flexionáveis se ajustam ao nome a que se referem. «As duas versões revisadas» apresenta marcas de feminino e plural. Em «As versões seguem anexas», «anexas» predica o estado das versões. Em «As versões seguem em anexo», «em anexo» é uma expressão invariável. Faça a revisão identificando o referente de cada termo, mesmo quando estiver distante."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Regência verbal muda com o sentido",
      paragrafos: [
        "Compare «Os alunos assistiram à palestra» e «A equipe assistiu os moradores». Na escrita formal, a acepção de assistir a um evento pede «a», enquanto o sentido de prestar assistência admite construção direta. Em «A turma aspirava a melhores condições», «aspirar a» expressa desejo. Em «O equipamento aspirou a poeira», o verbo é direto e «a» é o artigo de «poeira».",
        "Outro caso de revisão é preferir uma coisa a outra. Em «A comissão preferiu a primeira versão à segunda», o primeiro «a» é artigo. Em «à segunda», há preposição exigida por «preferir» e artigo subentendido com «segunda versão». A crase escrita depende desse encontro, além das demais construções em que ocorre. Use a paráfrase masculina quando útil. «Preferiu o primeiro texto ao segundo» deixa visíveis a preposição e o artigo."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Regência nominal e revisão em contexto",
      paragrafos: [
        "Substantivos e adjetivos selecionam preposições. «Necessidade de tempo», «atenção aos detalhes», «favorável à proposta» e «compatível com a ementa» exemplificam relações diferentes. Em «favorável à proposta», o adjetivo rege «a» e «proposta» vem com artigo feminino. Em «favorável a propostas desse tipo», a preposição permanece, com o substantivo no plural sem artigo definido nesse uso.",
        "Ao revisar um parecer, uma ata ou uma tradução em português, delimite orações e localize o sujeito, os nomes referentes e os termos regentes. Consulte o manual ou dicionário pela acepção quando houver dúvida. Preserve conteúdo e voz do texto, explicando se a alteração decorre de concordância, de regência ou de uma escolha editorial de reescrita."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "Revise em duas passagens",
      enunciado: "«Falta três assinaturas necessárias, e o relator é favorável a proposta.»",
      explicacao: "Primeira passagem: «Faltam três assinaturas necessárias» porque «três assinaturas necessárias» é sujeito plural. Segunda passagem: «o relator é favorável à proposta» porque há preposição «a» e artigo «a». O texto revisado explicita os dois fenômenos."
    },
    {
      tipo: "atividade",
      id: "cg02-u6-a1",
      titulo: "Revise concordância verbal e nominal",
      enunciado: "Corrija na escrita formal «Devem haver três atas anexa, mas ainda falta as assinaturas».",
      itens: [
        "Localize o verbo impessoal e corrija a locução.",
        "Ajuste o adjetivo ao seu referente.",
        "Corrija a concordância de «faltar»."
      ],
      resposta: "«Deve haver três atas anexas, mas ainda faltam as assinaturas.» A locução com «haver» existencial fica no singular, «anexas» concorda com «atas» e «faltam» concorda com «as assinaturas»."
    },
    {
      tipo: "atividade",
      id: "cg02-u6-a2",
      titulo: "Compare regências em dois contextos",
      enunciado: "Complete «A direção assistiu ___ reunião» e «O grupo mostrou-se favorável ___ proposta».",
      itens: [
        "Indique o termo regente de cada lacuna.",
        "Explique o emprego do acento grave.",
        "Reescreva com substantivo masculino para conferir."
      ],
      resposta: "As duas lacunas recebem «à». O verbo «assistir», no sentido de presenciar, e o adjetivo «favorável» pedem «a», que se combina com o artigo feminino. Em «assistiu ao encontro» e «favorável ao projeto», a combinação fica visível em «ao»."
    },
    {
      tipo: "atividade",
      id: "cg02-u6-a3",
      titulo: "Preserve o sentido de um parecer",
      enunciado: "Revise «A equipe prefere a primeira análise do que a segunda. Segue anexo as notas».",
      itens: [
        "Corrija a construção de «preferir».",
        "Identifique o sujeito posposto na segunda frase.",
        "Apresente uma versão revisada e justifique as alterações."
      ],
      resposta: "Uma versão é «A equipe prefere a primeira análise à segunda. Seguem anexas as notas.» «Preferir» rege a preposição «a» introduzindo o segundo termo. «Seguem» concorda com «as notas», assim como o predicativo «anexas»."
    }
  ],
  fontes: [
    {
      id: "presidencia-manual-redacao-3ed",
      autor: "Presidência da República",
      ano: "2018",
      titulo: "Manual de Redação da Presidência da República — 3ª edição",
      publicacao: "Presidência da República",
      url: "https://www.gov.br/cidades/pt-br/midia/documentos/pdf/manualderedacao.pdf/@@download/file",
      idioma: "pt",
      acesso: "livre",
      nota: "Seções 11.7 e 11.8, sobre concordância verbal e nominal, regência e acepções de verbos selecionados.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
