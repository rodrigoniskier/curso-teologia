import type { ObraLivre } from './biblioteca';

/**
 * Entradas recuperadas pela auditoria de integridade de 19/08/2026 e novas
 * fontes abertas incorporadas após a consolidação inicial do acervo.
 *
 * Ficam separadas do arquivo histórico apenas para que as correções sejam
 * pequenas e auditáveis. `biblioteca-completa.ts` é a fonte consumida pela
 * interface e pelos validadores.
 */
export const bibliotecaExtra: ObraLivre[] = [
  {
    id: 'sblgnt', autor: 'Michael W. Holmes (ed.)', ano: '2010', titulo: 'The Greek New Testament: SBL Edition', publicacao: 'Society of Biblical Literature', url: 'https://www.sblgnt.com/', idioma: 'grc', acesso: 'livre', disciplinas: ['TE16'], nota: 'Texto grego criticamente editado e disponibilizado gratuitamente pela Society of Biblical Literature. A própria SBL esclarece que seu aparato registra diferenças entre edições publicadas e não substitui um aparato manuscritológico completo.', base: 'edição autorizada',
  },
  {
    id: 'stepbible', autor: 'Tyndale House, Cambridge', ano: '—', titulo: 'STEP Bible', publicacao: 'Tyndale House', url: 'https://www.stepbible.org/', idioma: 'en', acesso: 'livre', disciplinas: ['TE16'], nota: 'Ferramenta gratuita de leitura e pesquisa bíblica com recursos de línguas originais, busca e análise. Útil para conferência e exploração de dados; não substitui gramáticas, léxicos, edições críticas nem julgamento exegético.', base: 'edição autorizada',
  },
  {
    id: 'westminster-directory-1645', autor: 'Assembleia de Westminster', ano: '1645', titulo: 'A Directory for the Publike Worship of God', publicacao: 'Internet Archive / Westminster Assembly Project', url: 'https://archive.org/details/bim_early-english-books-1641-1700_a-directory-for-the-publ_1645_0', idioma: 'en', acesso: 'livre', disciplinas: ['TS09', 'TS08'], nota: 'Fac-símile público da edição de 1645, indicado pelo Westminster Assembly Project. Fonte primária para leitura pública, oração, pregação, sacramentos, Dia do Senhor, casamento, visitação, funerais, jejum, ações de graças e canto no horizonte da Assembleia de Westminster.', base: 'domínio público',
  },
  {
    id: 'sep-faith', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Faith', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/faith/', idioma: 'en', acesso: 'livre', disciplinas: ['CG08'], nota: 'Verbete acadêmico revisado por especialistas sobre os conceitos de fé e sua relação com razão, evidência e conhecimento.', base: 'edição autorizada',
  },
  {
    id: 'sep-filosofia-religiao', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Philosophy of Religion', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/philosophy-religion/', idioma: 'en', acesso: 'livre', disciplinas: ['CG08'], nota: 'Panorama acadêmico aberto dos principais problemas da filosofia da religião e das relações entre fé, razão e linguagem religiosa.', base: 'edição autorizada',
  },
  {
    id: 'sep-enlightenment', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Enlightenment', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/enlightenment/', idioma: 'en', acesso: 'livre', disciplinas: ['CG65'], nota: 'Síntese acadêmica aberta do Iluminismo, útil para situar a mudança epistemológica que molda a filosofia moderna.', base: 'edição autorizada',
  },
  {
    id: 'sep-hume', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'David Hume', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/hume/', idioma: 'en', acesso: 'livre', disciplinas: ['CG65'], nota: 'Verbete acadêmico aberto sobre Hume, incluindo causalidade, conhecimento e crítica da religião.', base: 'edição autorizada',
  },
  {
    id: 'sep-kant', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Immanuel Kant', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/kant/', idioma: 'en', acesso: 'livre', disciplinas: ['CG65'], nota: 'Introdução acadêmica aberta ao projeto crítico de Kant, à epistemologia e aos limites impostos à metafísica.', base: 'edição autorizada',
  },
  {
    id: 'sep-nietzsche', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Friedrich Nietzsche', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/nietzsche/', idioma: 'en', acesso: 'livre', disciplinas: ['CG65'], nota: 'Verbete acadêmico aberto sobre a crítica nietzschiana da moral, da religião e das pretensões de verdade.', base: 'edição autorizada',
  },
  {
    id: 'sep-plato', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Plato', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/plato/', idioma: 'en', acesso: 'livre', disciplinas: ['CG09'], nota: 'Introdução acadêmica aberta à filosofia de Platão e a seus principais problemas metafísicos, epistemológicos e éticos.', base: 'edição autorizada',
  },
  {
    id: 'sep-aquinas', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Thomas Aquinas', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/aquinas/', idioma: 'en', acesso: 'livre', disciplinas: ['CG09'], nota: 'Verbete acadêmico aberto sobre Tomás de Aquino, incluindo metafísica, conhecimento e a relação entre filosofia e teologia.', base: 'edição autorizada',
  },
  {
    id: 'sep-fallacies', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Fallacies', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/fallacies/', idioma: 'en', acesso: 'livre', disciplinas: ['CG58'], nota: 'Tratamento acadêmico aberto da história e classificação das falácias, com atenção às dificuldades de defini-las apenas por listas de erros.', base: 'edição autorizada',
  },
  {
    id: 'sep-aristotle-logic', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: "Aristotle's Logic", publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/aristotle-logic/', idioma: 'en', acesso: 'livre', disciplinas: ['CG58'], nota: 'Introdução acadêmica aberta à lógica aristotélica, ao silogismo e à tradição formal que dele se desenvolveu.', base: 'edição autorizada',
  },
  {
    id: 'sep-weber', autor: 'Stanford Encyclopedia of Philosophy', ano: '—', titulo: 'Max Weber', publicacao: 'Stanford University', url: 'https://plato.stanford.edu/entries/weber/', idioma: 'en', acesso: 'livre', disciplinas: ['CG10'], nota: 'Verbete acadêmico aberto sobre Weber, racionalização, ação social, religião e modernidade.', base: 'edição autorizada',
  },
  {
    id: 'openstax-sociology3', autor: 'Tonja R. Conerly, Kathleen Holmes e Asha Lal Tamang', ano: '2021', titulo: 'Introduction to Sociology 3e', publicacao: 'OpenStax / Rice University', url: 'https://openstax.org/details/books/introduction-sociology-3e', idioma: 'en', acesso: 'livre', disciplinas: ['CG10'], nota: 'Livro-texto universitário aberto e revisado por pares para sociologia introdutória. Cobre sociedade, cultura, instituições, grupos, socialização, estratificação, desigualdade, mudança social, educação, política e religião. Disponível gratuitamente sob licença CC BY-NC-SA 4.0.', base: 'edição autorizada',
  },
  {
    id: 'ibge-censo2022-religioes', autor: 'Instituto Brasileiro de Geografia e Estatística', ano: '2025', titulo: 'Censo Demográfico 2022 — Religiões: resultados preliminares da amostra', publicacao: 'IBGE / SIDRA', url: 'https://sidra.ibge.gov.br/pesquisa/censo-demografico/demografico-2022/amostra-religioes', idioma: 'pt', acesso: 'livre', disciplinas: ['CG10', 'CG63', 'TH05'], nota: 'Fonte oficial para o perfil religioso brasileiro do Censo 2022, com tabelas por religião, sexo, idade, cor ou raça, escolaridade e território. Permite substituir generalizações impressionistas por dados públicos com recorte e ano de referência explícitos.', base: 'edição autorizada',
  },
  {
    id: 'schaff-hcc2-pdf', autor: 'Philip Schaff', ano: '1885', titulo: 'History of the Christian Church, vol. II — PDF integral', publicacao: 'Christian Classics Ethereal Library', url: 'https://www.ccel.org/ccel/s/schaff/hcc2/cache/hcc2.pdf', idioma: 'en', acesso: 'livre', disciplinas: ['TH01'], nota: 'O segundo volume de Schaff em arquivo único, útil para leitura offline e citação; a mesma obra também está disponível em HTML.', base: 'domínio público',
  },
  {
    id: 'pm4ngos-project-dpro', autor: 'PM4NGOs', ano: '2020', titulo: 'Guia Project DPro — PMD Pro, 2ª edição', publicacao: 'PM4NGOs', url: 'https://pm4ngos.org/pt-br/metodologias-e-guias/project-dpro-pmd-pro/', idioma: 'pt', acesso: 'livre', disciplinas: ['CG53', 'TP60'], nota: 'Guia gratuito em português para gerenciamento de projetos no setor de desenvolvimento, com ferramentas de desenho, planejamento, execução, monitoramento, encerramento e sustentabilidade. A própria PM4NGOs o distribui sob licença Creative Commons BY-NC 4.0.', base: 'edição autorizada',
  },
  {
    id: 'anderson-linguistics2', autor: 'Catherine Anderson et al.', ano: '2022–2026', titulo: 'Essentials of Linguistics, 2nd edition', publicacao: 'eCampusOntario / McMaster University — Pressbooks', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/', idioma: 'en', acesso: 'livre', disciplinas: ['CG66', 'CG67'], nota: 'Livro-texto aberto de introdução à linguística com fonética, fonologia, morfologia, sintaxe, semântica, variação e metodologia. A edição Pressbooks oficial é mantida pela eCampusOntario e distribuída sob licença Creative Commons BY-NC-SA 4.0.', base: 'edição autorizada',
  },
  {
    id: 'sapir-language', autor: 'Edward Sapir', ano: '1921', titulo: 'Language: An Introduction to the Study of Speech', publicacao: 'Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/12629', idioma: 'en', acesso: 'livre', disciplinas: ['CG66', 'CG67', 'CG11'], nota: 'Clássico em domínio público sobre linguagem como fenômeno social e cultural, sua variabilidade e suas relações com pensamento, cultura e arte. Útil historicamente ao lado de uma introdução linguística contemporânea.', base: 'domínio público',
  },
  {
    id: 'state-language-methods', autor: 'Diane Larsen-Freeman', ano: '1990', titulo: 'Language Teaching Methods', publicacao: 'U.S. Department of State — American English', url: 'https://www.americanenglish.org/resourcescollection/language-teaching-methods', idioma: 'en', acesso: 'livre', disciplinas: ['CG66'], nota: 'Série de formação docente disponibilizada pelo Departamento de Estado dos EUA, com guia e demonstrações de seis métodos de ensino de línguas, incluindo audiolingual, abordagem de compreensão e abordagem comunicativa.', base: 'edição autorizada',
  },
  {
    id: 'pew-religious-landscape-2025', autor: 'Pew Research Center', ano: '2025', titulo: 'How the Global Religious Landscape Changed From 2010 to 2020', publicacao: 'Pew Research Center', url: 'https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/', idioma: 'en', acesso: 'livre', disciplinas: ['TH52'], nota: 'Relatório global construído a partir de censos e pesquisas em 201 países e territórios, útil para composição religiosa, mudança de afiliação e leitura crítica de tendências demográficas. Os dados têm ano de referência e devem ser atualizados quando nova rodada for publicada.', base: 'edição autorizada',
  },
  {
    id: 'unhcr-global-trends-2025', autor: 'UNHCR', ano: '2026', titulo: 'Figures at a glance — Global Trends 2025', publicacao: 'United Nations High Commissioner for Refugees', url: 'https://www.unhcr.org/about-unhcr/overview/figures-glance', idioma: 'en', acesso: 'livre', disciplinas: ['TH52'], nota: 'Página oficial com os números de deslocamento forçado no fim de 2025 e indicação explícita do Global Trends 2025 como fonte; usada para avaliar diásporas, migração e mudança da geografia missionária.', base: 'edição autorizada',
  },
  {
    id: 'undesa-urbanization-2025', autor: 'United Nations Department of Economic and Social Affairs', ano: '2025', titulo: 'World Urbanization Prospects 2025', publicacao: 'United Nations Population Division', url: 'https://www.un.org/development/desa/pd/world-urbanization-prospects-2025', idioma: 'en', acesso: 'livre', disciplinas: ['TH52'], nota: 'Fonte oficial da ONU para estimativas e metodologia de urbanização, útil tanto pelos dados quanto pela explicitação de como definições de cidade e assentamento afetam a leitura do campo.', base: 'edição autorizada',
  },
  {
    id: 'uscirf-2026', autor: 'U.S. Commission on International Religious Freedom', ano: '2026', titulo: '2026 Recommendations and Annual Report', publicacao: 'USCIRF', url: 'https://www.uscirf.gov/countries/2026-recommendations', idioma: 'en', acesso: 'livre', disciplinas: ['TH52'], nota: 'Relatório público sobre condições de liberdade religiosa em 2025. É uma fonte institucional de política pública e deve ser cotejada com legislação local, organismos multilaterais e testemunho de parceiros do contexto.', base: 'edição autorizada',
  },
  {
    id: 'glottolog-5-3', autor: 'Harald Hammarström, Robert Forkel, Martin Haspelmath e Sebastian Bank (eds.)', ano: '2026', titulo: 'Glottolog 5.3 — About Languoids', publicacao: 'Max Planck Institute / Glottolog', url: 'https://glottolog.org/glottolog/glottologinformation', idioma: 'en', acesso: 'livre', disciplinas: ['TH52', 'CG66', 'CG67'], nota: 'Base acadêmica aberta sobre línguas e famílias linguísticas, com versão e data explícitas. Serve para dimensionar diversidade linguística sem fingir que a classificação língua/dialeto é imutável.', base: 'edição autorizada',
  },
  {
    id: 'worldbank-internet-2026', autor: 'World Bank', ano: '2026', titulo: 'The Unfinished Digital Revolution: Expanding Internet Access', publicacao: 'Atlas of Global Development', url: 'https://data360.worldbank.org/en/atlas/internet-access/', idioma: 'en', acesso: 'livre', disciplinas: ['TH52'], nota: 'Síntese contemporânea do Banco Mundial sobre expansão e desigualdade de conectividade, usada para avaliar possibilidades e limites da presença missionária mediada por plataformas.', base: 'edição autorizada',
  },
  {
    id: 'cal-aramaic-daniel7', autor: 'Comprehensive Aramaic Lexicon Project', ano: '2026', titulo: 'Comprehensive Aramaic Lexicon — Biblical Aramaic, Daniel 7', publicacao: 'Hebrew Union College', url: 'https://cal.huc.edu/showachapter.php?fullcoord=32000728', idioma: 'en', acesso: 'livre', disciplinas: ['TE53'], nota: 'Texto aramaico de Daniel 7 tokenizado e ligado às ferramentas lexicais do CAL. O projeto do Hebrew Union College reúne milhões de formas aramaicas historicamente analisáveis e declara explicitamente que a base continua em desenvolvimento; citações acadêmicas devem registrar a data de consulta.', base: 'edição autorizada',
  },
  {
    id: 'calvino-daniel2', autor: 'João Calvino', ano: '1561', titulo: 'Commentary on Daniel — Volume 2', publicacao: 'Christian Classics Ethereal Library', url: 'https://ccel.org/ccel/calvin/calcom25/calcom25.toc.html', idioma: 'en', acesso: 'livre', disciplinas: ['TE53', 'TE54', 'TE55'], nota: 'Comentário reformado clássico em domínio público. A exposição de Daniel 7.13–14 interpreta a figura humana cristologicamente e sua aproximação ao Ancião de Dias em chave de exaltação e governo, oferecendo um contraponto histórico reformado à leitura moderna.', base: 'domínio público',
  },
  {
    id: 'unifal-normalizacao-2025', autor: 'Universidade Federal de Alfenas', ano: '2025', titulo: 'Manual de normalização e apresentação de trabalhos acadêmicos da UNIFAL-MG: com base nas normas de documentação da ABNT', publicacao: 'Sistema de Bibliotecas da UNIFAL-MG', url: 'https://www.unifal-mg.edu.br/bibliotecas/wp-content/uploads/sites/125/2025/05/Manual-de-normalizacao-2-edicao-revista-e-atualizada-12-05-2025.pdf', idioma: 'pt', acesso: 'livre', disciplinas: ['CG06', 'CG12', 'CG13'], nota: 'Manual institucional público, revisto e atualizado em 2025 com base nas normas ABNT vigentes. Cobre estrutura, apresentação, projeto de pesquisa, citações, notas e referências; a própria publicação autoriza reprodução de trechos com citação da fonte. Serve como guia operacional aberto, sem substituir adaptações exigidas pela IPB ou pelo seminário.', base: 'edição autorizada',
  },
  {
    id: 'prandi-sincretismo-1998', autor: 'Reginaldo Prandi', ano: '1998', titulo: 'Referências sociais das religiões afro-brasileiras: sincretismo, branqueamento, africanização', publicacao: 'Horizontes Antropológicos / SciELO', url: 'https://www.scielo.br/j/ha/a/g35m5TSrGjDp9HxYGjBqNGg', idioma: 'pt', acesso: 'livre', disciplinas: ['TS52', 'CG10', 'TH05'], nota: 'Artigo acadêmico aberto que descreve a formação histórica das religiões afro-brasileiras em momentos de sincretização, formação da Umbanda e reafricanização do Candomblé. Serve para descrever tradições e processos sociais antes de qualquer avaliação teológica reformada.', base: 'edição autorizada',
  },
  {
    id: 'iphan-terreiros', autor: 'Instituto do Patrimônio Histórico e Artístico Nacional', ano: '2025', titulo: 'Mesa-redonda debate a preservação de terreiros de religiões de matriz africana', publicacao: 'IPHAN', url: 'https://www.gov.br/iphan/pt-br/assuntos/noticias/mesa-redonda-debate-a-preservacao-de-terreiros-de-religioes-de-matriz-africana', idioma: 'pt', acesso: 'livre', disciplinas: ['TS52', 'TH05', 'CG63'], nota: 'Fonte oficial atual do IPHAN sobre preservação, reconhecimento e proteção do patrimônio cultural de terreiros e de religiões de matriz africana. Substitui a notícia legada de 2015, cujo endereço antigo deixou de apontar de forma estável para o conteúdo prometido.', base: 'edição autorizada',
  },
  {
    id: 'agostinho-predestinacao-santos', autor: 'Agostinho de Hipona', ano: '428–429', titulo: 'On the Predestination of the Saints, livro I', publicacao: 'New Advent / Nicene and Post-Nicene Fathers', url: 'https://www.newadvent.org/fathers/15121.htm', idioma: 'en', acesso: 'livre', disciplinas: ['TS01', 'TS53'], nota: 'Leia os capítulos 2–5 sobre a origem da fé e o chamado de Deus.', base: 'domínio público',
  },
  {
    id: 'atanasio-encarnacao-criacao', autor: 'Atanásio de Alexandria', ano: 'séc. IV', titulo: 'On the Incarnation of the Word', publicacao: 'New Advent / Nicene and Post-Nicene Fathers', url: 'https://www.newadvent.org/fathers/2802.htm', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Leia as seções 1–3. Observe como Atanásio apresenta a criação do nada pelo Verbo e relaciona criação e redenção.', base: 'domínio público',
  },
  {
    id: 'pca-relatorio-criacao-2000', autor: 'Presbyterian Church in America', ano: '2000', titulo: 'Report of the Creation Study Committee', publicacao: 'PCA Historical Center', url: 'https://pcahistory.org/pca/digest/studies/creation/report.pdf', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Seção IV, com as leituras dos dias corridos, dia-era, estrutura literária e dias analógicos. O relatório é um documento histórico da PCA.', base: 'edição autorizada',
  },
  {
    id: 'nasa-universo-idades', autor: 'NASA', ano: 's.d.', titulo: 'What is the Universe?', publicacao: 'NASA Science', url: 'https://science.nasa.gov/exoplanets/what-is-the-universe/', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Na seção sobre a idade do universo, confira as estimativas para a Terra e o universo e a descrição dos métodos usados.', base: 'domínio público',
  },
  {
    id: 'nas-evidencias-evolucao-2008', autor: 'National Academy of Sciences e Institute of Medicine', ano: '2008', titulo: 'Science, Evolution, and Creationism — The Evidence for Biological Evolution', publicacao: 'National Academies Press', url: 'https://decapoda.nhm.org/pdfs/27680/27680.pdf', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Capítulo 2, pp. 17–36, na cópia do Natural History Museum of Los Angeles County. Consulte o tratamento do registro fóssil e das comparações moleculares como linhas de evidência.', base: 'edição autorizada',
  },
  {
    id: 'tomas-suma-inicio-do-mundo', autor: 'Tomás de Aquino', ano: 'séc. XIII', titulo: 'Suma Teológica, I, questão 46: O começo da duração das criaturas', publicacao: 'New Advent', url: 'https://www.newadvent.org/summa/1046.htm', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Leia o artigo 2, especialmente a resposta sobre a diferença entre demonstração filosófica e conhecimento do começo do mundo pela revelação.', base: 'edição autorizada',
  },
  {
    id: 'tomas-suma-predestinacao', autor: 'Tomás de Aquino', ano: 'séc. XIII', titulo: 'Suma Teológica, I, questão 23: Predestinação', publicacao: 'New Advent', url: 'https://www.newadvent.org/summa/1023.htm', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Leia o artigo 5, especialmente a resposta e a distinção entre a predestinação em seu conjunto e a ordem de seus efeitos.', base: 'edição autorizada',
  },
  {
    id: 'remonstrancia-1610', autor: 'Remonstrantes', ano: '1610', titulo: 'The Five Articles of the Remonstrants', publicacao: 'Christian Classics Ethereal Library / Philip Schaff, The Creeds of Christendom, vol. III', url: 'https://ccel.org/ccel/schaff/creeds3/creeds3.iv.xv.html', idioma: 'en', acesso: 'livre', disciplinas: ['TS01'], nota: 'Compare o artigo I, sobre eleição em Cristo, com os artigos III–IV, sobre a iniciativa e a necessidade da graça.', base: 'domínio público',
  },
  {
    id: 'dort-crcna', autor: 'Sínodo de Dort', ano: '1619', titulo: 'The Canons of Dort', publicacao: 'Christian Reformed Church in North America', url: 'https://www.crcna.org/welcome/beliefs/confessions/canons-dort', idioma: 'en', acesso: 'livre', disciplinas: ['TH03', 'TS01', 'TS04', 'TS53'], nota: 'Texto integral oficial em inglês, com introdução histórica e a estrutura original dos Cânones. Permite estudar a controvérsia sobre eleição, expiação, conversão e perseverança sem substituir o documento pelo acrônimo TULIP.', base: 'edição autorizada',
  },
  {
    id: 'meeter-dort', autor: 'H. Henry Meeter Center for Calvin Studies', ano: '2018', titulo: 'Synod of Dordt — historical introduction and conference resources', publicacao: 'Calvin University', url: 'https://calvin.edu/meeter-center/events/past-conferences-and-exhibits', idioma: 'en', acesso: 'livre', disciplinas: ['TH03', 'TS53'], nota: 'Introdução acadêmica do quarto centenário com cronologia, participantes e panorama das decisões sobre cânones, tradução bíblica, catequese, ordem eclesiástica e formação teológica.', base: 'edição autorizada',
  },
  {
    id: 'rufino-comentario-credo', autor: 'Rufino de Aquileia', ano: 'início do séc. V', titulo: 'Commentary on the Apostles’ Creed', publicacao: 'New Advent / Nicene and Post-Nicene Fathers', url: 'https://www.newadvent.org/fathers/2711.htm', idioma: 'en', acesso: 'livre', disciplinas: ['TS53'], nota: 'Leia §§ 2–4 e 18. Compare o uso batismal, as variantes locais e a observação sobre a cláusula da descida aos mortos.', base: 'domínio público',
  },
  {
    id: 'schaff-creeds-1', autor: 'Philip Schaff', ano: '1877', titulo: 'The Creeds of Christendom, vol. I — History of the Creeds', publicacao: 'Christian Classics Ethereal Library', url: 'https://www.ccel.org/ccel/schaff/creeds1.html', idioma: 'en', acesso: 'livre', disciplinas: ['TH03', 'TS11', 'TS53'], nota: 'Volume histórico em domínio público com capítulos documentados sobre a controvérsia arminiana, Dort e Westminster. Complementa o terceiro volume, já presente no acervo, que reúne os textos confessionais.', base: 'domínio público',
  },
  {
    id: 'westminster-opc', autor: 'Orthodox Presbyterian Church', ano: '—', titulo: 'Westminster Standards — Historical Preface', publicacao: 'Orthodox Presbyterian Church', url: 'https://opc.org/preface.html', idioma: 'en', acesso: 'livre', disciplinas: ['TH03', 'TS11', 'TS53'], nota: 'Síntese denominacional que distingue convocação parlamentar, participação escocesa, produção dos padrões e recepção posterior na Escócia e no presbiterianismo mundial.', base: 'edição autorizada',
  },
  {
    id: 'westminster-ordinance-1643', autor: 'Parlamento da Inglaterra', ano: '1643', titulo: 'Ordinance for the calling of an Assembly of Learned and Godly Divines', publicacao: 'British History Online', url: 'https://www.british-history.ac.uk/no-series/acts-ordinances-interregnum/pp180-184', idioma: 'en', acesso: 'livre', disciplinas: ['TH03', 'TS11'], nota: 'Texto primário da ordenança que convocou a Assembleia de Westminster, preservado na coleção Acts and Ordinances of the Interregnum, 1642–1660.', base: 'domínio público',
  },
  {
    id: 'westphalia-yale', autor: 'Sacro Império Romano-Germânico, França e aliados', ano: '1648', titulo: 'Treaty of Westphalia', publicacao: 'Avalon Project — Yale Law School', url: 'https://avalon.law.yale.edu/17th_century/westphal.asp', idioma: 'en', acesso: 'livre', disciplinas: ['TH03', 'TH04', 'CG65'], nota: 'Tradução histórica de um dos instrumentos da Paz de Westfália em acervo jurídico universitário, com cláusulas de paz, anistia, restituição, religião e organização imperial.', base: 'domínio público',
  },
  {
    id: 'consulta-filioque-2003', autor: 'Consulta Teológica Ortodoxa-Católica da América do Norte', ano: '2003', titulo: 'The Filioque: A Church-Dividing Issue? An Agreed Statement', publicacao: 'United States Conference of Catholic Bishops', url: 'https://www.usccb.org/resources/filioque-a-church-dividing-issue.pdf', idioma: 'en', acesso: 'livre', nota: 'Consulte as seções I, II e III.2 para a história textual e a distinção entre a questão teológica e a questão da autoridade para alterar o Credo.', disciplinas: ['TS53'], base: 'edição autorizada',
  },
  {
    id: 'atos-calcedonia-npnf', autor: 'Concílio de Calcedônia', ano: '451', titulo: 'Council of Chalcedon — atas e documentos', publicacao: 'New Advent / Nicene and Post-Nicene Fathers', url: 'https://www.newadvent.org/fathers/3811.htm', idioma: 'en', acesso: 'livre', nota: 'Consulte as sessões I, II e V para a leitura das atas anteriores, a recepção dos credos e a formulação da definição.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'chambesy-cristologia-1990', autor: 'Comissão Mista do Diálogo Teológico entre a Igreja Ortodoxa e as Igrejas Ortodoxas Orientais', ano: '1990', titulo: 'Second Agreed Statement', publicacao: 'Delegação Permanente do Patriarcado Ecumênico junto ao Conselho Mundial de Igrejas', url: 'https://www.ecupatria.org/documents/second-agreed-statement-1990/', idioma: 'en', acesso: 'livre', nota: 'Leia os itens 1–8 para comparar as fórmulas cristológicas e os itens 9–10 para distinguir o acordo da comissão de suas recomendações às igrejas.', disciplinas: ['TS53'], base: 'edição autorizada',
  },
  {
    id: 'orange-529-latim', autor: 'Segundo Concílio de Orange', ano: '529', titulo: 'Concilium Arausicanum — cânones e definição de fé', publicacao: 'Wikisource em latim', url: 'https://la.wikisource.org/wiki/Concilium_Arausicanum_(529)', idioma: 'la', acesso: 'livre', nota: 'Leia os cânones I–V, VII, IX–X, XIII e XVIII e a Definitione fidei. A transcrição não identifica a edição impressa. Compare a tradução inglesa quando houver dúvida sobre a leitura.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'orange-529-ewtn', autor: 'Segundo Concílio de Orange', ano: '529', titulo: 'Council of Orange — Canons and Conclusion', publicacao: 'EWTN', url: 'https://www.ewtn.com/catholicism/library/local-council-history-and-text-1472', idioma: 'en', acesso: 'livre', nota: 'Tradução inglesa dos 25 cânones e da conclusão, precedida de uma introdução editorial. Use a numeração dos cânones para comparar com o latim.', disciplinas: ['TS53'], base: 'edição autorizada',
  },
  {
    id: 'schaff-orange-529', autor: 'Philip Schaff', ano: 'séc. XIX', titulo: 'History of the Christian Church, vol. III, § 160 — Council of Orange', publicacao: 'Christian Classics Ethereal Library', url: 'https://www.ccel.org/ccel/schaff/hcc3.iii.xii.xliv.html', idioma: 'en', acesso: 'livre', nota: 'Consulte o contexto de Cesário de Arles, a síntese dos cânones e a recepção por Bonifácio II. A expressão semiagostinianismo é a classificação do historiador.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'confissao-augsburgo-1530', autor: 'Filipe Melanchthon (redação principal)', ano: '1530', titulo: 'The Augsburg Confession', publicacao: 'Christian Classics Ethereal Library / Philip Schaff, The Creeds of Christendom, vol. III', url: 'https://ccel.org/ccel/schaff/creeds3/creeds3.iii.ii.html', idioma: 'en', acesso: 'livre', nota: 'Leia os artigos IV–VII e X. A edição assinala variantes. No artigo X, confira a redação de 1530 e use a nota para identificar a revisão de 1540.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'formula-concordia-epitome', autor: 'Teólogos luteranos da Fórmula de Concórdia', ano: '1577', titulo: 'The Formula of Concord — Epitome', publicacao: 'Christian Classics Ethereal Library / Philip Schaff, The Creeds of Christendom, vol. III', url: 'https://ccel.org/ccel/schaff/creeds3/creeds3.iii.iv.html', idioma: 'en', acesso: 'livre', nota: 'Leia a regra e norma introdutória e os artigos III–VII. Observe como cada artigo apresenta a questão, as afirmações e as posições rejeitadas.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'formula-concordia-declaracao-solida', autor: 'Teólogos luteranos da Fórmula de Concórdia', ano: '1577', titulo: 'The Formula of Concord — Solid Declaration', publicacao: 'BookOfConcord.org', url: 'https://bookofconcord.org/solid-declaration/', idioma: 'en', acesso: 'livre', nota: 'Consulte os artigos III–VII para acompanhar a argumentação ampliada sobre justificação, boas obras, lei, evangelho e Ceia.', disciplinas: ['TS53'], base: 'edição autorizada',
  },
  {
    id: 'genebra-confissao-1536', autor: 'Igreja de Genebra (atribuída a Guilherme Farel no catálogo)', ano: '1536–1537', titulo: 'Confession de la Foy', publicacao: 'Bibliothèque de Genève / e-rara', url: 'https://www.e-rara.ch/gep_g/download/pdf/1751640', idioma: 'fr', acesso: 'livre', nota: 'Fac-símile do impresso Bc 3356. Leia os artigos 1, 7–9, 14 e 16. O catálogo data o exemplar de 1536 entre colchetes.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'genebra-arquivos-farel-calvino', autor: 'Archives d’État de Genève', ano: 's.d.', titulo: 'Guillaume Farel et Jean Calvin', publicacao: 'Archives d’État de Genève', url: 'https://archives-etat-ge.ch/page_de_base/16-guillaume-farel-et-jean-calvin/', idioma: 'fr', acesso: 'livre', nota: 'Nas seções La confession de foi e Le duo Guillaume Farel et Jean Calvin à Genève, confira a cronologia de 1536–1537 e a relação entre confissão, disciplina e governo da cidade.', disciplinas: ['TS53'], base: 'edição autorizada',
  },
  {
    id: 'consenso-zurique-1551', autor: 'João Calvino e Henrique Bullinger', ano: '1551', titulo: 'Consensio mutua in re sacramentaria', publicacao: 'Bibliothèque de Genève / e-rara', url: 'https://www.e-rara.ch/gep_g/doi/10.3931/e-rara-2469?lang=en', idioma: 'la', acesso: 'livre', nota: 'Edição latina impressa em Genebra por Jean Crespin, em 1551, do acordo concluído em 1549. A ficha da biblioteca dá acesso às páginas digitalizadas.', disciplinas: ['TS53'], base: 'domínio público',
  },
  {
    id: 'consenso-zurique-beveridge', autor: 'João Calvino e Henrique Bullinger', ano: '1549', titulo: 'Consensus Tigurinus — tradução de Henry Beveridge', publicacao: 'The Book of Concord', url: 'https://thebookofconcord.org/sources-and-context/consensus-tigurinus/', idioma: 'en', acesso: 'livre', nota: 'Leia o documento a partir do cabeçalho Mutual Consent e coteje os artigos 7–10, 12–18 e 21–23. A apresentação editorial anterior ao documento expõe uma leitura luterana.', disciplinas: ['TS53'], base: 'domínio público',
  },
];
