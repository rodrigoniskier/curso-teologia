import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "cg02-u1-frase-oracao-periodo",
  disciplina: "CG02",
  unidade: 1,
  titulo: "Introdução à sintaxe",
  objetivo: "Distinguir frase, oração e período, delimitar orações com base em seus núcleos verbais e aplicar a análise à leitura de trechos acadêmicos, bíblicos e teológicos.",
  topicosCobertos: [
    "Frase, oração e período"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Três níveis de análise de um aviso",
      paragrafos: [
        "Leia três avisos afixados à entrada de uma sala. «Silêncio!» funciona como pedido completo no contexto. «A aula começou.» também é um enunciado completo e se organiza em torno de um verbo. «A aula começou, mas dois alunos ainda esperavam no corredor.» continua sendo um único enunciado e contém dois centros de predicação.",
        "Na tradição gramatical escolar brasileira, frase é um enunciado com valor comunicativo no contexto. Pode consistir em uma palavra, em um grupo nominal ou em uma estrutura verbal. Oração é a unidade sintática centrada em um verbo ou em uma locução verbal. Um período é uma frase organizada em uma ou mais orações. Há período simples com uma oração e período composto com duas ou mais. Uma oração pode integrar um período sem constituir sozinha um enunciado suficiente no contexto."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Como delimitar as orações",
      paragrafos: [
        "Em «A turma vai ler o texto amanhã», a locução «vai ler» funciona como um núcleo verbal. Há uma oração. Em «A turma leu o texto e discutiu a conclusão», «leu» e «discutiu» organizam duas orações. Na segunda, o sujeito é recuperado da primeira. A concordância das duas formas com «a turma» no singular oferece uma pista.",
        "Uma forma não finita pode constituir núcleo de oração reduzida. Em «Ao comparar as traduções, a turma percebeu a diferença», «comparar» predica um evento e introduz a oração reduzida de infinitivo, com relação temporal. «Percebeu» organiza a oração principal. Veja primeiro se as formas fazem parte de uma locução ou se cada uma organiza uma predicação própria. Use pontuação e conectivos como pistas de leitura."
      ]
    },
    {
      tipo: "exemplo",
      titulo: "Delimite a condição e a consequência",
      enunciado: "«Se o leitor ignorar o contexto, poderá atribuir ao autor uma conclusão precipitada.»",
      explicacao: "«Se o leitor ignorar o contexto» é a oração que enuncia a condição. «Poderá atribuir ao autor uma conclusão precipitada» é a principal. «Poderá atribuir» é uma locução. A interpretação precisa conservar o valor condicional do primeiro segmento."
    },
    {
      tipo: "texto",
      titulo: "3. O ganho de leitura",
      paragrafos: [
        "Em textos bíblicos e teológicos, um período pode concentrar afirmação, fundamento, condição e finalidade. Identifique o verbo da oração principal e relacione a ele os demais segmentos. Em «A comissão revisou a exposição para que a classe entendesse o argumento», o objetivo indicado pela segunda oração pertence ao ato de revisar. A divisão ajuda a expor o raciocínio com fidelidade ao trecho. Se comparar duas traduções em português, analise a formulação de cada versão e observe como cada uma explicita as relações."
      ]
    },
    {
      tipo: "atividade",
      id: "cg02-u1-a1",
      titulo: "Classifique três enunciados",
      enunciado: "Considere «Que alegria!», «Chegaram os convidados.» e «Chegaram os convidados e a reunião começou.»",
      itens: [
        "Indique quais são frases.",
        "Distinga o período simples do composto.",
        "Justifique a contagem a partir dos núcleos verbais."
      ],
      resposta: "Os três enunciados funcionam como frases. O primeiro é uma frase nominal. O segundo é período simples, centrado em «chegaram». O terceiro é composto e tem duas orações, com «chegaram» e «começou»."
    },
    {
      tipo: "atividade",
      id: "cg02-u1-a2",
      titulo: "Identifique locução e oração reduzida",
      enunciado: "Analise «Ao ler a carta, os alunos puderam reconhecer o propósito do autor.»",
      itens: [
        "Localize as formas verbais.",
        "Separe a oração reduzida da principal.",
        "Explique como a locução afeta a contagem."
      ],
      resposta: "«Ao ler a carta» é uma oração reduzida de infinitivo. «Os alunos puderam reconhecer o propósito do autor» é a principal. «Puderam reconhecer» reúne auxiliar e verbo principal. O período tem duas orações."
    },
    {
      tipo: "atividade",
      id: "cg02-u1-a3",
      titulo: "Separe afirmação e fundamento",
      enunciado: "Analise «A conclusão deve ser revista porque a citação omitiu a condição.»",
      itens: [
        "Identifique os dois núcleos verbais.",
        "Indique a oração que introduz a razão.",
        "Reescreva em dois períodos preservando a relação."
      ],
      resposta: "Os núcleos são «deve ser revista» e «omitiu». A oração introduzida por «porque» apresenta a razão da revisão. Uma reescrita possível é «A citação omitiu a condição. Por esse motivo, a conclusão precisa ser revista.»"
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
      nota: "Aula 9, sobre a distinção entre enunciado, oração e período e a organização dos constituintes.",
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
      nota: "Seções 11.1 e 11.3, sobre construção de frases e fragmentação sintática.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
