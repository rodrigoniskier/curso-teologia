import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg02-u3-complemento-verbal",
  disciplina: "CG02",
  unidade: 3,
  titulo: "Termos integrantes da oração",
  objetivo: "Identificar o verbo regente e distinguir objeto direto, indireto e outros constituintes, explicando como a transitividade e a regência variam com o sentido e a construção.",
  topicosCobertos: [
    "Complemento verbal"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. O verbo organiza seus complementos",
      paragrafos: [
        "Em «O professor recomendou o artigo aos alunos», o verbo apresenta aquilo que foi recomendado e a quem se recomenda. «O artigo» funciona como objeto direto. «Aos alunos» funciona como objeto indireto. Em «O grupo discordou da conclusão», «da conclusão» completa o sentido relacional de «discordar de». Analise primeiro o verbo no sentido empregado e depois quais termos ele seleciona.",
        "A transitividade descreve o comportamento do verbo em uma construção. Uma frase pode empregar um verbo sem enunciar seu objeto quando o contexto permite recuperar a informação. Em «O grupo já leu», o texto lido pode estar implícito. Em «O grupo leu o relatório», está expresso. A possibilidade de omissão, sozinha, não decide se um termo funciona como complemento."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Como usar mais de um diagnóstico",
      paragrafos: [
        "Na análise tradicional, o objeto direto costuma ser ligado ao verbo sem preposição exigida e pode admitir «o», «a», «os», «as» na norma escrita. Em «A equipe revisou o capítulo», «o capítulo» pode ser retomado por «o» e pode tornar-se sujeito na passiva «O capítulo foi revisado pela equipe». São evidências complementares, úteis em construções que admitem essas transformações.",
        "O objeto indireto vem com preposição vinculada ao verbo. «Aos alunos» em «O professor recomendou o texto aos alunos» admite «lhes» na escrita formal. Já em «A equipe duvidou do relato», a retomada natural é «dele». Certas descrições distinguem complemento oblíquo de objeto indireto em casos desse tipo. No quadro tradicional usado aqui, nomeie o verbo regente e explicite a preposição e a função, mesmo quando sua gramática emprega outra convenção."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "Preposição é pista, não critério isolado",
      enunciado: "Compare «A comissão apresentou o relatório à igreja», «A comissão se reuniu à tarde» e «Os fiéis amam a Deus».",
      explicacao: "«À igreja» é o destinatário exigido pela construção de apresentar algo a alguém. «À tarde» acrescenta uma circunstância. «A Deus» em «amam a Deus» é caso tradicional de objeto direto preposicionado. «Amar» também admite objeto direto sem preposição, como em «amam o próximo»."
    },
    {
      tipo: "texto",
      titulo: "3. O que a análise muda no texto",
      paragrafos: [
        "Compare «O relatório informou os leitores sobre a decisão» com «O relatório informou a decisão aos leitores». Ambas as construções distribuem conteúdo e destinatário, mas o objeto direto muda. Ao reescrever para uma ata ou estudo, indique claramente o que foi informado e a quem. Em períodos mais longos, confirme também a que verbo pertence cada complemento. Essa análise reduz ambiguidades sobre responsabilidade, conteúdo ou destinatário."
      ]
    },
    {
      tipo: "atividade",
      id: "cg02-u3-a1",
      titulo: "Identifique os complementos",
      enunciado: "Analise «A professora mostrou o manuscrito aos estudantes durante a aula».",
      itens: [
        "Nomeie o verbo e seu sentido.",
        "Identifique o objeto direto e o indireto.",
        "Separe a circunstância dos complementos."
      ],
      resposta: "«Mostrou» tem o sentido de apresentar algo a alguém. «O manuscrito» é objeto direto e «aos estudantes» é indireto. «Durante a aula» localiza temporalmente a ação."
    },
    {
      tipo: "atividade",
      id: "cg02-u3-a2",
      titulo: "Compare verbos e preposições",
      enunciado: "Considere «O grupo consultou o parecer» e «O grupo discordou do parecer».",
      itens: [
        "Identifique o termo que depende de cada verbo.",
        "Mostre como o pronome pode retomá-lo.",
        "Explique a diferença de regência."
      ],
      resposta: "«O parecer» é objeto direto de «consultou» e pode ser retomado por «o». «Do parecer» é complemento de «discordou de» e admite «dele». O segundo verbo seleciona a preposição «de» nesse sentido."
    },
    {
      tipo: "atividade",
      id: "cg02-u3-a3",
      titulo: "Reescreva sem perder o destinatário",
      enunciado: "Uma ata registrou «O secretário comunicou à turma, com antecedência». O contexto indica que houve mudança de sala.",
      itens: [
        "Explicite a informação comunicada.",
        "Preserve o destinatário e a indicação temporal.",
        "Nomeie a função dos dois complementos."
      ],
      resposta: "Uma redação possível é «O secretário comunicou a mudança de sala à turma com antecedência.» «A mudança de sala» é objeto direto e «à turma» é objeto indireto. «Com antecedência» acrescenta a circunstância."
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
      nota: "Aula 9, sobre seleção de complementos, predicadores e diferença entre argumentos e adjuntos.",
      tipo: "curso"
    },
    {
      id: "presidencia-manual-redacao-3ed",
      autor: "Presidência da República",
      ano: "2018",
      titulo: "Manual de Redação da Presidência da República — 3ª edição",
      publicacao: "Presidência da República",
      url: "https://www.gov.br/cidades/pt-br/midia/documentos/pdf/manualderedacao.pdf/@@download/file",
      idioma: "pt",
      acesso: "livre",
      nota: "Seção 11.8, sobre dependência e regência de verbos com sentidos distintos.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
