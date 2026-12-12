import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u6-vida-intelectual",
  disciplina: "TP02",
  unidade: 6,
  titulo: "O pastor e sua vida intelectual",
  objetivo: "Organizar hábitos de leitura, exame de fontes e estudo compartilhado que sustentem a interpretação bíblica e melhorem o ensino, o aconselhamento e as decisões pastorais.",
  topicosCobertos: [
    "Cultivo do intelecto",
    "Importância da atividade intelectual"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. O estudo continua depois da formatura",
      paragrafos: [
        "Um pastor recebe duas perguntas na mesma semana. Uma professora da Escola Dominical quer saber como explicar um texto difícil. Um presbítero leu um recorte de uma resolução e supõe que ele altera a prática da igreja. Nas duas conversas, o ministro pode prestar um serviço melhor se souber formular a pergunta, localizar a fonte e comunicar o que ela permite concluir.",
        "Em 1 Timóteo 4:11–16, Paulo liga a leitura pública da Escritura, a exortação, o ensino e a atenção à própria conduta. A formação intelectual serve a uma tarefa pública e pode produzir progresso perceptível. Em 2 Timóteo 4:13, o pedido pelos livros e pergaminhos registra necessidades concretas de Paulo, sem detalhar o conteúdo desses materiais. O pedido é um ponto de partida para pensar no lugar que ferramentas e tempo de leitura ainda ocupam no trabalho ministerial."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Como cultivar o intelecto com uma agenda real",
      paragrafos: [
        "Escolha uma pergunta que mereça um ciclo de estudo, como o sentido de uma passagem ou a origem de uma prática congregacional. Reserve horários recorrentes e comece pela leitura integral da fonte central, com o contexto da passagem ou do documento. Registre o que observou antes de abrir comentários. Em seguida, escolha um interlocutor competente, inclua uma leitura fundamentada que possa corrigir uma impressão inicial e sintetize os resultados em linguagem que outro professor consiga discutir.",
        "Organize a nota de estudo em quatro partes. Anote a pergunta, a evidência observada com página ou seção, sua conclusão provisória e uma dúvida aberta. Registre data e edição quando elas afetarem a interpretação. Spurgeon inclui em Lectures to My Students uma preleção a obreiros com poucos recursos. Uma biblioteca modesta pode servir a um bom ciclo de estudo quando as poucas fontes escolhidas são trabalhadas a fundo e suas lacunas são reconhecidas."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Em que o trabalho intelectual melhora o pastoreio",
      paragrafos: [
        "Um sermão se beneficia quando a aplicação decorre do que a passagem afirma em seu contexto. Uma visita ou conselho se beneficia quando o pastor sabe distinguir uma questão bíblica de um juízo técnico que pede outro profissional. Em uma reunião de oficiais, localizar o artigo, a redação em vigor e a competência do órgão ajuda a avaliar a proposta em conjunto. O mesmo hábito de estudo produz resultados distintos conforme a tarefa. Pode gerar um esboço, uma pergunta de encaminhamento ou um parecer limitado.",
        "O estudo também produz correção pública quando uma afirmação ensinada se mostra equivocada. Se uma classe recebeu uma informação imprecisa, apresente a fonte revisada, indique o que muda e responda às perguntas. Para avaliar a formação ao fim de um trimestre, selecione um ensino, uma decisão e uma conversa em que suas anotações permitiram ler melhor, decidir com mais precisão ou reconhecer um limite."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u6-a1",
      titulo: "Confira uma afirmação antes da aula",
      enunciado: "Um vídeo afirma que certa prática da igreja foi definida por um concílio. Você tem apenas a frase recortada do vídeo.",
      itens: [
        "Indique o documento a buscar.",
        "Diga quais informações devem ser registradas.",
        "Formule uma frase para usar enquanto a confirmação estiver em aberto."
      ],
      resposta: "Localize o documento do concílio e a edição ou compilação vigente. Registre seção, data, destinatários e contexto. Enquanto isso, diga que a atribuição ainda está em conferência e explique qual fonte permitiria confirmá-la."
    },
    {
      tipo: "atividade",
      id: "tp02-u6-a2",
      titulo: "Planeje quatro semanas de leitura",
      enunciado: "Escolha uma passagem que sua igreja estudará no mês seguinte e uma pergunta real de interpretação.",
      itens: [
        "Reserve períodos de leitura e revisão.",
        "Defina como um interlocutor poderá contribuir.",
        "Indique um produto que você consiga avaliar."
      ],
      resposta: "Uma sequência possível começa com leitura do texto e registro das dúvidas, passa pela comparação de um comentário e de outra leitura fundamentada e termina com a revisão do esboço por um colega. Avalie se o material final consegue ligar cada aplicação à passagem."
    },
    {
      tipo: "atividade",
      id: "tp02-u6-a3",
      titulo: "Conserte uma informação ensinada",
      enunciado: "Uma referência usada no domingo atribuiu a um autor uma posição que o contexto da obra modifica.",
      itens: [
        "Diga primeiro o que precisa ser verificado.",
        "Redija o conteúdo da correção em uma frase.",
        "Indique em que contexto a correção deve chegar a quem ouviu o erro."
      ],
      resposta: "Leia o trecho maior e confirme a edição. Na ocasião em que a turma voltará ao assunto, identifique a posição que o autor efetivamente sustenta e diga como isso altera o argumento apresentado. Ofereça a passagem para que as pessoas possam verificá-la."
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
      nota: "Leia 1 Timóteo 4:11–16 e 2 Timóteo 4:9–13 no argumento de cada carta."
    },
    {
      id: "spurgeon-lectures",
      autor: "Charles Haddon Spurgeon",
      ano: "1877",
      titulo: "Lectures to My Students",
      publicacao: "Internet Archive",
      url: "https://archive.org/details/lecturestomystud1877spur",
      idioma: "en",
      tipo: "obra-primaria",
      acesso: "livre",
      nota: "Consulte To Workers with Slender Apparatus sobre oportunidades de aprendizagem com poucos recursos."
    },
    {
      id: "baxter-reformed-pastor",
      autor: "Richard Baxter",
      ano: "1656",
      titulo: "The Reformed Pastor",
      publicacao: "Internet Archive",
      url: "https://archive.org/details/reformedpastor00baxt",
      idioma: "en",
      tipo: "obra-primaria",
      acesso: "livre",
      nota: "Retome a exortação ao cuidado do ministro consigo e a atenção ao ensino que de fato alcança o rebanho."
    }
  ],
  atualizadoEm: "2026-12-12"
};
