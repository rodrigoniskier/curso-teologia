import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg02-u2-sujeito-e-tipos-de-predicado",
  disciplina: "CG02",
  unidade: 2,
  titulo: "Termos essenciais",
  objetivo: "Localizar o sujeito por concordância e estrutura e distinguir predicados verbal, nominal e verbo-nominal em passagens com ordens e construções variadas.",
  topicosCobertos: [
    "Sujeito",
    "Predicado verbal, nominal e verbo-nominal"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. O sujeito pode vir depois do verbo",
      paragrafos: [
        "Compare «Chegaram ao Conselho os relatórios» e «Os relatórios chegaram ao Conselho». O núcleo «relatórios» se relaciona com o verbo nas duas ordens. Troque-o por «o relatório» e observe «Chegou ao Conselho o relatório». A concordância oferece evidência mais segura que a posição do termo. Em «Os relatórios da comissão chegaram», o núcleo é «relatórios», e «da comissão» o determina.",
        "O sujeito pode ser expresso ou recuperável. «Revisamos a pauta» tem sujeito «nós» reconhecível pela desinência. Em «Bateram à porta» sem referente recuperável, a terceira pessoa do plural permite leitura de sujeito indeterminado. Já em «Havia duas propostas», «haver», no sentido de existir, é impessoal e permanece no singular. Compare com «Existiam duas propostas», que tem sujeito expresso e exige concordância."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. O que distingue os predicados",
      paragrafos: [
        "No predicado verbal, uma forma verbal significativa constitui o núcleo. Em «O professor explicou o problema», o núcleo verbal «explicou» seleciona um complemento. No predicado nominal, o núcleo informativo é o predicativo do sujeito, ligado a ele por verbo de ligação. Em «O professor permaneceu atento», «atento» atribui uma condição ao sujeito.",
        "O predicado verbo-nominal tem núcleo verbal e predicativo. Em «O professor saiu satisfeito», o verbo indica um acontecimento e «satisfeito» atribui um estado ao professor. Em «A turma considerou a leitura proveitosa», o predicativo «proveitosa» é atribuído ao objeto «a leitura». A flexão ajuda a identificar o referente em «A turma considerou os estudos proveitosos»."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "A função depende da construção",
      enunciado: "Compare «Os alunos ficaram inquietos» e «Os alunos ficaram na sala».",
      explicacao: "Na primeira, «inquietos» predica um estado dos alunos, e «ficaram» funciona como verbo de ligação. Na segunda, «ficaram» preserva o sentido de permanecer em um lugar, com «na sala» indicando localização. O uso do verbo fundamenta a classificação."
    },
    {
      tipo: "quadro",
      titulo: "Procedimento de revisão",
      itens: [
        "Delimite a oração e circule seu núcleo verbal.",
        "Verifique a relação de concordância e a forma que realiza o sujeito, quando houver.",
        "Teste a quem se atribui uma qualidade ou estado e se o verbo exprime uma ação ou ocorrência própria.",
        "Em uma tradução ou exposição, confira se a reescrita preserva quem age e a quem se atribui o estado."
      ]
    },
    {
      tipo: "atividade",
      id: "cg02-u2-a1",
      titulo: "Encontre o sujeito em ordem inversa",
      enunciado: "Analise «Ao final do debate, surgiram novas perguntas da turma.»",
      itens: [
        "Localize o sujeito e seu núcleo.",
        "Identifique a função de «ao final do debate» para o sentido.",
        "Faça a prova de concordância passando o sujeito para o singular."
      ],
      resposta: "O sujeito é «novas perguntas da turma», com núcleo «perguntas». O segmento inicial localiza o acontecimento no tempo. No singular, «Ao final do debate, surgiu uma nova pergunta da turma.»"
    },
    {
      tipo: "atividade",
      id: "cg02-u2-a2",
      titulo: "Classifique os predicados",
      enunciado: "Compare «Os presbíteros reuniram o grupo», «Os presbíteros estavam atentos» e «Os presbíteros voltaram animados».",
      itens: [
        "Indique o núcleo verbal ou nominal em cada predicado.",
        "Explique a função de «animados».",
        "Reescreva a terceira oração com outro sujeito."
      ],
      resposta: "O primeiro predicado é verbal, com núcleo «reuniram». O segundo é nominal, com predicativo «atentos». O terceiro é verbo-nominal, com «voltaram» e «animados», predicativo do sujeito. Exemplo de troca «A professora voltou animada.»"
    },
    {
      tipo: "atividade",
      id: "cg02-u2-a3",
      titulo: "Distinga sujeito indeterminado e oração sem sujeito",
      enunciado: "Compare «Disseram que a sala mudou», escrito sem mencionar quem falou, e «Havia duas salas disponíveis».",
      itens: [
        "Analise o sujeito de «disseram» no contexto dado.",
        "Descreva o caso de «havia».",
        "Reescreva a segunda oração com «existir». "
      ],
      resposta: "O sujeito de «disseram» é indeterminado nesse contexto. «Havia», no sentido de existir, é impessoal. Na reescrita, «Existiam duas salas disponíveis», o sujeito «duas salas disponíveis» leva o verbo ao plural."
    }
  ],
  fontes: [
    {
      id: "cecierj-linguistica-ii-sintaxe",
      autor: "Eduardo Kenedy e Ricardo Lima",
      ano: "2013",
      titulo: "Linguística II — volume 2",
      publicacao: "Fundação CECIERJ / Consórcio CEDERJ",
      url: "https://canal.cecierj.edu.br/012016/34b97bdb80761585cf64577066b63726.pdf",
      idioma: "pt",
      acesso: "livre",
      nota: "Aula 9, sobre constituintes, predicação e funções sintáticas.",
      tipo: "curso"
    },
    {
      id: "ciber-termos-oracao",
      autor: "F. V. Peixoto da Fonseca",
      ano: "1999",
      titulo: "Essência, integrantes e acessórios da oração",
      publicacao: "Ciberdúvidas da Língua Portuguesa / Iscte",
      url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/essencia-integrantes-e-acessorios-da-oracao/3588",
      idioma: "pt",
      acesso: "livre",
      nota: "Consulta sobre sujeito, predicado e a classificação tradicional dos termos da oração.",
      tipo: "artigo"
    }
  ],
  atualizadoEm: "2026-12-12"
};
