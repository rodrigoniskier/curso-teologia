import type { MaterialUnidade } from '../../tipos';

export const material: MaterialUnidade = {
  id: "tp02-u4-cuidado-com-o-corpo",
  disciplina: "TP02",
  unidade: 4,
  titulo: "O pastor e o cuidado com seu corpo",
  objetivo: "Planejar o cuidado com a saúde física e mental e avaliar escolhas de aparência, higiene e vestimenta à luz da responsabilidade pastoral e do contexto de serviço.",
  topicosCobertos: [
    "Cuidados com a saúde física",
    "Cuidados com a saúde mental",
    "O pastor e o cuidado com a aparência",
    "Cuidados com a higiene",
    "Cuidados com a vestimenta"
  ],
  blocos: [
    {
      tipo: "texto",
      titulo: "1. Cuidar de quem cuida",
      paragrafos: [
        "Depois de duas semanas com visitas à noite, um pastor começa a cancelar refeições, perde a atenção nas reuniões e responde com impaciência em casa. Ele propõe compensar o atraso assumindo mais uma noite de trabalho. Em Atos 20:28, o encargo de prestar atenção ao rebanho vem acompanhado do dever de olhar para si mesmo. A pergunta pastoral é o que precisa de cuidado e que condições de trabalho estão dificultando esse cuidado.",
        "Em 1 Coríntios 6:12–20, Paulo trata do corpo no contexto da imoralidade sexual e da união com Cristo. A passagem ensina que a vida corporal pertence ao Senhor. O Catecismo Maior, na resposta 135, inclui entre os deveres do sexto mandamento o emprego de meios legítimos para preservar a própria vida e a do próximo. A aptidão para servir convive com adoecimento, deficiência, envelhecimento e necessidade de receber assistência."
      ]
    },
    {
      tipo: "texto",
      titulo: "2. Saúde física e organização do trabalho",
      paragrafos: [
        "Observe uma semana real. Em que dias a agenda permite tempo suficiente para dormir, fazer refeições, movimentar-se e comparecer a consultas necessárias? Quais compromissos ocupam períodos que deveriam permitir recuperação? O Guia de Atividade Física do Ministério da Saúde apresenta formas de incorporar movimento à vida cotidiana e considerar condições e capacidades diferentes. Uma mudança inicial pode ser reservar horário para caminhar ou realizar outra atividade compatível com a condição da pessoa e com as orientações de sua equipe de saúde.",
        "Combine com o Conselho quem atenderá durante o período de descanso e como uma necessidade urgente será comunicada. Registre o que foi delegado de forma que as pessoas saibam quem procurar. Se um compromisso exige toda semana que o ministro cancele um cuidado de saúde, reveja a distribuição da tarefa. A proteção do tempo depende também de quem organiza o trabalho."
      ]
    },
    {
      tipo: "texto",
      titulo: "3. Saúde mental, apoio e encaminhamento",
      paragrafos: [
        "Spurgeon descreve o abatimento de ministros em The Minister’s Fainting Fits, uma das preleções aos seus alunos. A experiência de pressão merece escuta concreta. Pergunte há quanto tempo houve mudança de sono, disposição ou concentração e como isso interfere no cotidiano. Um colega de confiança pode ouvir, apoiar e ajudar a combinar cobertura para tarefas urgentes. Reserve à pessoa a decisão sobre quais informações de saúde ela quer compartilhar e defina com ela o que a liderança precisa saber para organizar o trabalho.",
        "Se o sofrimento persiste, piora ou prejudica o funcionamento cotidiano, incentive avaliação por profissional de saúde. Na rede pública, a Unidade Básica de Saúde pode acolher e orientar o percurso, e os CAPS acolhem pessoas em intenso sofrimento psíquico, conforme a organização da rede local. A oração e a presença pastoral podem acompanhar o cuidado profissional. Distribuir a carga também ajuda a tratar condições de trabalho que agravam o sofrimento."
      ]
    },
    {
      tipo: "texto",
      titulo: "4. Aparência, higiene e vestimenta",
      paragrafos: [
        "A aparência diz respeito à apresentação que facilita o encontro. Em Tiago 2:1–9, a igreja é advertida contra atribuir honra segundo riqueza e roupa. Use o critério para examinar se a cobrança por determinada aparência expressa exigência da ocasião ou preferência social. Reconheça as condições econômicas, as necessidades de acessibilidade e os costumes reais das pessoas, inclusive dos que visitam a igreja pela primeira vez.",
        "A higiene é uma forma de cuidado com quem compartilha o espaço. Mantenha o asseio e lave as mãos nos momentos pertinentes. Em visitas hospitalares, siga também as orientações do serviço sobre higiene e acesso. A vestimenta deve favorecer o exercício da tarefa e considerar o uso do espaço, o clima, a mobilidade e o caráter da ocasião. Um culto fúnebre, um encontro de adolescentes e uma visita a uma enfermaria pedem decisões situadas. Havendo expectativa local, explique sua finalidade e acolha adaptações."
      ]
    },
    {
      tipo: "atividade",
      id: "tp02-u4-a1",
      titulo: "Reorganize uma semana sobrecarregada",
      enunciado: "Um ministro tem três reuniões noturnas seguidas, duas manhãs de deslocamento e adia repetidamente uma consulta.",
      itens: [
        "Indique um compromisso a delegar e uma janela a proteger.",
        "Defina como comunicar quem assumirá demandas urgentes.",
        "Escolha um sinal observável para revisar o plano."
      ],
      resposta: "Delegue uma reunião a quem tem atribuição para conduzi-la e reserve a consulta e uma noite de descanso. Avise à liderança e aos membros o canal de urgência. Depois de duas semanas, confira se a cobertura funcionou e se a consulta pôde ser mantida."
    },
    {
      tipo: "atividade",
      id: "tp02-u4-a2",
      titulo: "Acolha um colega em sofrimento",
      enunciado: "Um colega relata semanas de isolamento, sono ruim e dificuldade para preparar atividades que antes realizava com regularidade.",
      itens: [
        "Formule uma pergunta concreta de escuta.",
        "Indique um caminho de busca de apoio.",
        "Planeje como organizar a agenda com discrição."
      ],
      resposta: "Pergunte como os sintomas têm interferido nas tarefas e o que ele gostaria que mudasse nesta semana. Incentive avaliação por profissional de saúde e combine apoio para viabilizar a procura. A liderança pode ajustar o serviço com a informação necessária à cobertura, preservados os detalhes pessoais."
    },
    {
      tipo: "atividade",
      id: "tp02-u4-a3",
      titulo: "Prepare três ocasiões de serviço",
      enunciado: "No mesmo dia ocorrerão uma visita hospitalar, uma conversa comunitária ao ar livre e um culto fúnebre.",
      itens: [
        "Explique um critério de aparência e vestimenta para cada ocasião.",
        "Identifique o que cabe ao serviço de saúde definir na visita.",
        "Revise uma expectativa de apresentação que possa discriminar."
      ],
      resposta: "Na enfermaria, respeite o protocolo do serviço, inclusive de higiene. Na conversa ao ar livre, considere calor e mobilidade. No culto fúnebre, considere sobriedade e costume da comunidade. Em todos os casos, avalie apresentação pela finalidade, sem tomar preço ou marca como sinal de dignidade."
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
      nota: "Leia Atos 20:28; 1 Coríntios 6:12–20; Tiago 2:1–9."
    },
    {
      id: "catecismo-maior",
      autor: "Assembleia de Westminster",
      ano: "1647",
      titulo: "O Catecismo Maior de Westminster",
      publicacao: "Monergismo",
      url: "https://www.monergismo.com/textos/catecismos/catecismomaior_westminster.htm",
      idioma: "pt",
      tipo: "documento",
      acesso: "livre",
      nota: "Consulte a resposta 135 sobre o cuidado com a vida."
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
      nota: "Consulte The Minister’s Fainting Fits como testemunho pastoral histórico."
    },
    {
      id: "ms-guia-atividade-fisica",
      autor: "Ministério da Saúde",
      ano: "2021",
      titulo: "Guia de atividade física para a população brasileira",
      publicacao: "Ministério da Saúde",
      url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view",
      idioma: "pt",
      acesso: "livre",
      nota: "Consulte as recomendações de movimento na vida cotidiana segundo a faixa etária e a condição.",
      tipo: "documento"
    },
    {
      id: "ms-caps",
      autor: "Ministério da Saúde",
      ano: "s.d.",
      titulo: "Centros de Atenção Psicossocial",
      publicacao: "Ministério da Saúde",
      url: "https://www.gov.br/saude/pt-br/composicao/saes/desmad/raps/caps/caps/",
      idioma: "pt",
      acesso: "livre",
      nota: "Consulte a descrição da rede pública e do acolhimento em saúde mental.",
      tipo: "documento"
    },
    {
      id: "ms-higiene-maos-servicos-saude",
      autor: "Ministério da Saúde, Anvisa e Fiocruz",
      ano: "2013",
      titulo: "Protocolo para a prática de higiene das mãos em serviços de saúde",
      publicacao: "Ministério da Saúde",
      url: "https://www.gov.br/saude/pt-br/composicao/saes/seguranca-do-paciente/protocolos-de-seguranca-do-paciente/protocolo-higiene-das-maos.pdf/view",
      idioma: "pt",
      acesso: "livre",
      nota: "Consulte a orientação de higiene das mãos aplicável aos serviços de saúde.",
      tipo: "documento"
    }
  ],
  atualizadoEm: "2026-12-12"
};
