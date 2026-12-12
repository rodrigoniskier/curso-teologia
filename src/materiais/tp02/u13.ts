import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u13-sociedades-internas",
  disciplina: "TP02",
  unidade: 13,
  titulo: "O pastor e as sociedades internas da igreja",
  objetivo: "Explicar como as sociedades internas se organizam na IPB e planejar o relacionamento do pastor com suas diretorias, conselheiros e instâncias de supervisão.",
  topicosCobertos: [
    "Organização das sociedades internas",
    "Relacionamento com as sociedades internas"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Quando a agenda de uma sociedade afeta toda a igreja",
      paragrafos: [
        "Uma diretoria quer realizar um encontro de formação na mesma data em que a igreja programou uma atividade integrada. Um segundo pedido envolve uso de verba e convite a alguém de fora. A diretoria, o conselheiro e o pastor precisam saber quem decide cada assunto. O encontro serve a uma finalidade quando sua proposta explica a necessidade atendida, as condições da igreja e o benefício esperado para os participantes.",
        "Em 1 Coríntios 12:12–27, Paulo apresenta a comunidade como um corpo composto de membros diferentes. As sociedades internas ajudam pessoas a participar da oração, da formação cristã, da comunhão e do serviço. Sua organização abre espaços de iniciativa para grupos distintos e deve servir à edificação da igreja a que pertencem."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Como as sociedades se organizam",
      paragrafos: [
        "Na IPB, a Constituição atribui ao Conselho a supervisão da educação religiosa e do trabalho das sociedades e demais organizações da igreja, no art. 83, alínea h. O Guia de Trabalho das Sociedades Internas trata de disposições comuns e de regras próprias de cada sociedade. No âmbito local, o Conselho organiza a sociedade segundo o guia aplicável e nomeia o conselheiro que estabelece a interlocução com ela.",
        "A diretoria conduz o trabalho previsto nas normas aplicáveis. Para iniciar ou reorganizar uma sociedade, confirme com o Conselho a finalidade, a situação dos participantes, o processo de organização, as responsabilidades e as formas de registro. Mantenha calendário comum com a igreja. Verifique como encaminhar pedidos, uso de recursos e relatórios e como se dá a ligação com a federação correspondente. Para detalhes de composição, prazos ou procedimentos, consulte a redação do guia específico adotada na igreja."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Acompanhamento pastoral com interlocutores claros",
      paragrafos: [
        "O pastor pode orientar temas de estudo, acompanhar a formação de líderes e participar de conversas que peçam atenção doutrinária ou pastoral. O conselheiro colabora com a diretoria, encaminha demandas ao Conselho e retorna com suas decisões. Em caso de calendário concorrente, o pastor pode ajudar a esclarecer prioridades, enquanto a diretoria apresenta alternativas e o Conselho delibera os assuntos de sua competência.",
        "Use uma revisão periódica para examinar quais pessoas passaram a participar, como a sociedade cooperou com a igreja, o que foi aprendido e o que deverá ser ajustado. Uma diretoria pode apresentar um relatório breve com objetivos, atividades e recursos empregados, acompanhado dos registros necessários. Acompanhe a continuidade quando mudarem as pessoas responsáveis. Preserve os registros institucionais e oriente a entrega de informações que a próxima equipe realmente precisará."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u13-a1",
      titulo: "Encaminhe um pedido de atividade",
      enunciado: "Uma sociedade quer convidar um palestrante e reservar uma data que ainda não consta do calendário comum.",
      itens: [
        "Indique o que a diretoria deve justificar.",
        "Explique a atuação do conselheiro.",
        "Diga o que deve ser decidido antes da divulgação."
      ],
      resposta: "Apresente objetivo, público, tema, necessidade de recursos e datas possíveis. Use o conselheiro para encaminhar a matéria e receber o retorno. Confirme calendário, responsabilidade doutrinária e eventuais autorizações antes de divulgar."
    },
    {
      tipo: "atividade",
      id: "tp02-u13-a2",
      titulo: "Organize a transição da diretoria",
      enunciado: "A diretoria que termina seu período deixa uma programação iniciada e despesas ainda em conferência.",
      itens: [
        "Liste o que deve ser entregue à próxima equipe.",
        "Indique o cuidado com pendências e registros financeiros.",
        "Defina quem acompanha a transição."
      ],
      resposta: "Entregue calendário, atas ou registros previstos, atribuições e pendências financeiras documentadas. Identifique o que depende de aprovação e o que já foi executado. Combine o acompanhamento pelo conselheiro e o encaminhamento ao Conselho quando couber."
    },
    {
      tipo: "atividade",
      id: "tp02-u13-a3",
      titulo: "Avalie uma programação aparentemente bem-sucedida",
      enunciado: "A sociedade realizou mais eventos que no ano anterior, mas poucas pessoas novas participaram e várias datas conflitaram com atividades da igreja.",
      itens: [
        "Indique duas evidências além do total de eventos.",
        "Proponha uma mudança para o próximo período.",
        "Mostre como a diretoria pode prestar contas."
      ],
      resposta: "Observe a integração de novos participantes e o efeito de datas concorrentes. Priorize atividades ligadas a objetivos formativos e alinhe o calendário com antecedência. Apresente uma síntese periódica ao conselheiro e ao Conselho sobre aprendizado, participação, recursos e próximos passos."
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
      nota: "Leia 1 Coríntios 12:12–27 sobre a participação de membros diversos no serviço do corpo."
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
      nota: "Consulte o art. 83, alíneas a e h, da Constituição da IPB sobre governo e supervisão da educação e das organizações."
    },
    {
      id: "ipb-gtsi-parte-comum",
      autor: "Igreja Presbiteriana do Brasil",
      ano: "2019",
      titulo: "Guia de Trabalho das Sociedades Internas — Parte Comum",
      publicacao: "IPB — Guia unificado",
      url: "https://ipbgraca.org.br/documentos/manual_unificado_IPB2019.pdf",
      idioma: "pt",
      acesso: "livre",
      nota: "Leia a Parte Comum, arts. 1–8, sobre finalidade, organização local e relação com o conselheiro. Confira alterações e a seção específica aplicável.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
