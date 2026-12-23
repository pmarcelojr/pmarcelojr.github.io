// Conteúdo bilíngue do site. Regra: toda alteração entra em PT e EN.
// Ver AGENTS.md (regras de conteúdo) antes de editar.
export type Lang = 'pt' | 'en';

export const LINKEDIN = 'https://www.linkedin.com/in/marcelo-santos-tecnologia';

export const content = {
  pt: {
    title: 'Marcelo Santos — Backend .NET e Python | APIs AWS para Sistemas Financeiros',
    description:
      'Software Engineer backend .NET e Python, APIs e AWS para sistemas financeiros que não podem errar. 3x AWS Certified, São Paulo, Brasil.',
    nav: [
      ['Sobre', '#sobre'], ['Cases', '#cases'], ['Experiência', '#experiencia'],
      ['Stack', '#stack'], ['Certificações', '#certificacoes'], ['Blog', '/blog/'], ['Contato', '/contato/'],
    ],
    badge: '200 OK · Software Engineer @ Itaú Unibanco',
    h1a: 'Sistemas financeiros ', h1b: 'que não podem errar.',
    lead: 'Backend .NET e Python sobre AWS para produtos de investimento — atualmente no Itaú Unibanco, integrando a nuvem a sistemas legados, com monitoramento e automação. 3x AWS Certified.',
    ctaCases: 'Conheça meu trabalho ↗', ctaTalk: 'Vamos conversar ↗', contactPath: '/contato/', ctaPdf: 'Baixar perfil em PDF ↓',
    pdf: '/assets/marcelo-santos-perfil.pdf',
    stats: [
      ['9+ anos', 'entregando em TI, desde 2017'], ['3x AWS', 'certificações AWS'],
      ['3 cases', 'código público no GitHub'], ['Fundos', 'conta e ordem, domínio financeiro'],
    ],
    aboutNo: '01', aboutTitle: 'Sobre — backend .NET e Python',
    about:
      'Em TI desde 2017 — 9+ anos de trajetória, da infraestrutura à engenharia de plataformas. Foco em APIs backend escaláveis em .NET e Python sobre cloud AWS, integrando plataformas modernas a sistemas legados. Perfil analítico, técnico e colaborativo, com o trabalho sempre alinhado ao negócio — hoje, produtos de investimento no mercado financeiro.',
    photoAlt: 'Marcelo Santos de óculos escuros e moletom claro, sorrindo em Londres com o Big Ben e o rio Tâmisa ao fundo',
    pillars: [
      ['APIs .NET e Python', 'Serviços e microsserviços em C# (.NET Core) e Python para produtos de investimento, com Clean Architecture, SOLID e estratégias de testes.'],
      ['Cloud AWS para backend', 'Serviços rodando em ECS e Lambda atrás do API Gateway, com DynamoDB e S3 na persistência — tudo provisionado com Terraform e CloudFormation e entregue via CI/CD.'],
      ['Cloud ⇄ legado', 'Evolução de plataformas em ambiente híbrido: nuvem pública e privada integradas a sistemas legados, com monitoramento e automação.'],
    ],
    expAreasNo: '02', expAreasTitle: 'Áreas de expertise',
    expAreasLead: 'Problemas que eu resolvo, não lista de ferramenta.',
    expAreas: [
      ['APIs financeiras idempotentes', 'Aporte, resgate e posição sem processar duas vezes: chave de idempotência, validação de negócio e erro previsível.'],
      ['Integração cloud e legado', 'Nuvem conversando com sistema legado sem parar a operação: arquivo, conciliação, DLQ e reprocessamento seguro.'],
      ['Observabilidade', 'Log estruturado, métrica, SLO e alerta desde o desenho, não depois do primeiro incidente.'],
      ['Mensageria e eventos', 'Kafka desacoplando serviços, com retry, backoff e efeito idempotente no consumo.'],
      ['Modernização sem big bang', 'Evoluir plataforma em passos verificáveis, com IaC, CI/CD e monitoramento no caminho.'],
    ],
    anatomyNo: '03', anatomyTitle: 'Anatomia de um backend financeiro em AWS',
    anatomyLead:
      'O caminho típico de uma requisição em um backend financeiro: dos canais digitais à borda na AWS, aos serviços .NET e Python, à persistência e aos sistemas legados. Toque em cada camada.',
    layers: [
      { glyph: '→', name: 'Cliente', sub: 'canais digitais', title: 'Quem chama', text: 'A requisição nasce nos canais digitais e nas aplicações cliente que consomem o serviço. O contrato da API precisa ser previsível: quem consome não deveria adivinhar como o serviço se comporta.' },
      { glyph: '⇄', name: 'API Gateway', sub: 'borda AWS', title: 'A porta de entrada na AWS', text: 'API Gateway concentra a borda dos serviços: roteamento, autenticação e limites antes de a chamada chegar ao código. Entrada validada aqui protege todo o resto do serviço.' },
      { glyph: '⚙', name: 'Serviços', sub: '.NET Core · Python', title: 'Onde a regra de negócio vive', text: 'APIs em C# (.NET Core) e Python rodando em containers no ECS e funções Lambda. É a camada que traduz o produto de investimento em código, com Clean Architecture e testes.' },
      { glyph: '▦', name: 'Dados', sub: 'DynamoDB · S3 · Redis', title: 'Persistência dos serviços', text: 'DynamoDB para acesso rápido, S3 para objetos e arquivos e Redis como cache, com bancos relacionais como SQL Server e PostgreSQL onde o modelo pede e mensageria com Kafka desacoplando os serviços. Quando há ingestão ou ETL no caminho, Glue e Firehose entram como apoio — a camada existe para servir às APIs, não o contrário.' },
      { glyph: '⌘', name: 'Legado', sub: 'sistemas legados', title: 'A integração com o legado', text: 'Parte crítica do trabalho: fazer a plataforma moderna conversar com sistemas legados de grande porte, evoluindo os dois lados sem interromper a operação — com IaC, CI/CD e monitoramento no caminho.' },
    ],
    casesNo: '04', casesTitle: 'Cases práticos de APIs .NET, Python e AWS',
    casesLead:
      'Prova de trabalho, não lista de tecnologia: cases pessoais sobre o meu domínio real, simulados, com dados fictícios e sem relação com sistemas reais do empregador, cada um no formato problema → decisão → prova. Os três já têm código publicado em repositórios públicos separados no GitHub — é lá que a prova se confere, sem métrica inventada.',
    published: 'Código publicado', viewCode: 'Ver código no GitHub ↗',
    labels: { problem: 'Problema', decision: 'Decisão', proof: 'Prova' },
    cases: [
      {
        kicker: 'case 01 · flagship', title: 'API de fundos conta e ordem simulada',
        problem: 'Mostrar o domínio em que trabalho todos os dias — fundos, cotistas, aportes, resgates e posição — de forma simulada, com dados fictícios e sem relação com sistemas reais do empregador.',
        decision: 'API .NET construída do zero com dados fictícios: idempotência obrigatória no aporte e no resgate, validações de negócio, testes automatizados e CI no GitHub Actions.',
        proof: 'Código publicado em repositório público no GitHub, com README e decisões documentadas. Sem métrica inventada.',
        tags: ['.NET Core', 'idempotência', 'testes', 'GitHub Actions'],
        url: 'https://github.com/pmarcelojr/case-fundos-conta-ordem',
      },
      {
        kicker: 'case 02', title: 'Cloud ⇄ legado: API moderna, legado simulado',
        problem: 'Integrar o moderno ao legado é parte central da minha trajetória no mercado financeiro — e quase nenhum portfólio backend mostra como isso se faz.',
        decision: 'Integração simulada em Python: arquivo posicional entre os dois mundos, conciliação, divergências em DLQ, reprocessamento idempotente e retry com backoff.',
        proof: 'Código publicado em repositório público no GitHub, com o fluxo de conciliação e reprocessamento demonstrável. Sem métrica inventada.',
        tags: ['Python', 'arquivo posicional', 'conciliação', 'DLQ'],
        url: 'https://github.com/pmarcelojr/case-cloud-legado',
      },
      {
        kicker: 'case 03', title: 'Lab de observabilidade',
        problem: 'Backend é invisível: quem avalia não vê o sistema rodando, só a lista de tecnologias.',
        decision: 'Serviço pequeno em Python instrumentado de ponta a ponta — logs estruturados e métricas — com script de carga, SLO e alertas documentados.',
        proof: 'Código publicado em repositório público no GitHub, incluindo um post-mortem simulado. Sem métrica inventada.',
        tags: ['Python', 'logs estruturados', 'métricas', 'SLO'],
        url: 'https://github.com/pmarcelojr/case-observabilidade',
      },
    ],
    expNo: '05', expTitle: 'Experiência em backend e mercado financeiro',
    expLead:
      'Em TI desde 2017: do suporte e infraestrutura no MASP à engenharia de software no mercado financeiro. Descrições em alto nível, sem dados internos dos empregadores — o foco é o que cada etapa construiu.',
    jobs: [
      {
        when: 'abr/2024 — atual', role: 'Analista de Engenharia de TI Pleno', org: 'Itaú Unibanco — mercado financeiro', current: true,
        bullets: [
          'Desenvolvimento backend para fundos de investimento conta e ordem: evolução de APIs em C# (.NET Core) e Python no ECS e em Lambda, atrás do API Gateway.',
          'Persistência com DynamoDB e S3, conectando a nuvem a sistemas legados de grande porte.',
          'Infraestrutura repetível com Terraform e CloudFormation e entrega via CI/CD no GitHub Actions.',
          'Monitoramento e automação em ambiente híbrido, planejamento técnico e alinhamento direto com o negócio, em Scrum — Glue e Firehose como apoio de dados quando o produto pede.',
        ],
      },
      {
        when: 'nov/2021 — mar/2024', role: 'Analista de Engenharia de TI Júnior', org: 'Itaú Unibanco', current: false,
        bullets: [
          'Construção e evolução de microsserviços .NET Core para fundos de investimento conta e ordem, em cloud pública e privada, com S3 e DynamoDB na persistência.',
          'Pipelines de CI/CD com CodePipeline e GitLab e automações em Shell Script e AWS CLI.',
          'Infraestrutura descrita em CloudFormation — a etapa em que entrega contínua e nuvem viraram rotina.',
        ],
      },
      {
        when: 'dez/2020 — nov/2021', role: 'Estagiário de TI', org: 'Itaú Unibanco', current: false,
        bullets: [
          'Atuação na área de custódia de cheques, com automação de rotinas operacionais dentro de iniciativas de transformação digital.',
          '.NET Core no back-end, SQL Server nos dados e Angular na interface, trabalhando em Scrum.',
          'Foi aqui que o backend virou o centro da trajetória.',
        ],
      },
      {
        when: 'out/2018 — jul/2020', role: 'Analista de TI', org: 'MASP — Museu de Arte de São Paulo', current: false,
        bullets: [
          'Evolução de Assistente a Analista de TI dentro do MASP — na prática, de júnior a pleno: mais autonomia, com sistemas e serviços sob minha responsabilidade.',
          'Administração dos servidores e sistemas que mantinham o museu operando, em Azure e on-premises: Linux/Unix e Windows, monitoramento, bancos MySQL, SQL Server e PostgreSQL e o ERP Protheus (TOTVS), com projetos de melhoria do ambiente.',
          'A virada de chave antes do Itaú: a base de infraestrutura que hoje sustenta as decisões de backend e cloud.',
        ],
      },
      {
        when: 'out/2017 — dez/2019', role: 'Assistente de TI', org: 'MASP — Museu de Arte de São Paulo', current: false,
        bullets: [
          'Início da trajetória em TI, como Assistente de TI — o equivalente ao júnior da época: suporte, infraestrutura e operação do dia a dia do museu.',
          'Suporte a usuários e redes, equipamentos, backups e segurança de dados.',
          'A base operacional e técnica que depois sustentou o trabalho com infraestrutura e cloud.',
        ],
      },
    ],
    stackNo: '06', stackTitle: 'Stack backend: .NET, Python, APIs e AWS',
    stackLead:
      'Todas as tecnologias da trajetória, separadas por camada: .NET, Python, APIs e AWS no centro, com mensageria, cache, observabilidade, servidores e IA sustentando o serviço em produção. O restante é apoio e a base que mantém a operação de pé.',
    stack: [
      ['// linguagens e frameworks', 'Core do serviço', ['C#', '.NET Core / .NET', 'ASP.NET Core', 'Python', 'APIs REST', 'Microsserviços', 'Shell Script', 'Integração com sistemas legados', 'Angular']],
      ['// aws · compute e apis', 'Onde o serviço roda', ['AWS', 'ECS', 'Lambda', 'API Gateway', 'EC2', 'Amazon SQS', 'IAM', 'VPC']],
      ['// mensageria e dados', 'Eventos, cache e persistência', ['DynamoDB', 'S3', 'Redis', 'Kafka', 'SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'AWS Glue', 'Amazon Data Firehose']],
      ['// cloud, iac e devops', 'Infra como código e entrega', ['Terraform', 'CloudFormation', 'GitHub Actions', 'CI/CD', 'CodePipeline', 'AWS CLI', 'Git', 'GitHub', 'GitLab', 'Azure']],
      ['// observabilidade e testes', 'Enxergar o serviço rodando', ['Datadog', 'Grafana', 'Amazon CloudWatch', 'Monitoramento', 'Métricas, logs e traces', 'xUnit', 'Estratégias de testes', 'Chaos Engineering']],
      ['// arquitetura e práticas', 'Como o sistema se sustenta', ['Clean Architecture', 'Arquitetura Hexagonal', 'SOLID', '12 Factors', 'GitFlow', 'Scrum', 'Kanban']],
      ['// servidores e operação', 'A base que sustenta tudo', ['Linux', 'Windows Server', 'Unix', 'Administração de servidores', 'Automação', 'Redes', 'Backups', 'Segurança de dados', 'Protheus (TOTVS)']],
      ['// ia e produtividade', 'Desenvolvimento assistido por IA', ['Devin Cloud', 'Agentes de IA', 'IA generativa aplicada ao desenvolvimento', 'Automação com IA']],
    ] as [string, string, string[]][],
    certNo: '07', certTitle: 'Certificações AWS e formação',
    certLead: 'Três certificações AWS no perfil — arquitetura, desenvolvimento e fundamentos — dentro de um total de 24 certificados.',
    certs: [
      ['AWS · ASSOCIATE', 'Solutions Architect – Associate', 'Desenho de arquiteturas escaláveis, seguras e eficientes em custo na AWS.'],
      ['AWS · ASSOCIATE', 'Developer – Associate', 'Desenvolvimento e manutenção de aplicações sobre os serviços da AWS.'],
      ['AWS · FOUNDATIONAL', 'Cloud Practitioner', 'Fundamentos de cloud, serviços, segurança e modelo de responsabilidade da AWS.'],
    ],
    alsoInProfile: 'Também no perfil',
    otherCerts: ['GitLab Certified Associate', 'Scrum Foundation Professional Certificate (SFPC) — CertiProf', 'DevOps Essentials Professional Certificate (DEPC) — CertiProf', 'Arquitetura de Soluções Foundation / Trained', 'Engenharia do Caos Trained', 'Associate Data Engineering'],
    education: [
      ['Pós-graduação em Cloud Computing', '2023', 'Instituto de Gestão e Tecnologia da Informação (IGTI), com bootcamps profissionais de Azure e AWS.'],
      ['Sistemas de Informação', '2018 — 2022', 'Universidade Paulista (UNIP).'],
    ],
    principlesNo: '08', principlesTitle: 'Como eu trabalho',
    principlesLead: 'Quatro princípios que aparecem em qualquer sistema que eu construo — no trabalho ou nos cases pessoais.',
    principles: [
      ['Confiabilidade é funcionalidade', 'Em sistema financeiro, errar custa dinheiro e confiança. Idempotência, reconciliação e testes não são enfeite: são o produto.'],
      ['Legado se evolui sem parar a operação', 'Modernizar não é reescrever tudo: é fazer a nuvem conversar com sistemas legados enquanto a operação continua, um passo verificável de cada vez.'],
      ['Observabilidade desde o desenho', 'Serviço que só avisa por reclamação já falhou duas vezes. Monitoramento e automação entram no desenho, não depois do primeiro incidente.'],
      ['Decisão com trade-off explícito', 'Clean Architecture, SOLID e 12 Factors como ferramentas, não dogma: cada escolha com o custo declarado e a alternativa descartada registrada.'],
    ],
    recNo: '09', recTitle: 'Quem trabalhou comigo',
    recQuote: 'Aprendizado rápido e autodidata: evoluiu de projetos com IoT para servidores, infraestrutura e cloud, com trabalho em equipe e persistência como marcas do caminho.',
    recWho: 'Leandro Udala Reis · Tech Lead, trabalhou com Marcelo',
    contactTitle: 'Vamos conectar?',
    contactLead:
      'O LinkedIn é o canal direto para falar de backend .NET e Python, APIs em AWS e integração com legado — ou para acompanhar os cases conforme forem saindo do papel. Para agilizar a conversa, conte em uma frase: qual é o contexto (empresa, projeto ou estudo); qual é o problema ou a oportunidade; qual é o prazo, se houver um.',
    contactCta: 'Abrir LinkedIn ↗',
    footerNav: [['Sobre', '#sobre'], ['Cases práticos', '#cases'], ['Experiência', '#experiencia'], ['Stack backend', '#stack'], ['Certificações AWS', '#certificacoes'], ['Blog', '/blog/'], ['Contato', '/contato/']],
    editorialTitle: 'Política editorial',
    editorial: [
      'Conteúdo autoral de Marcelo Santos, escrito para mostrar como trabalho — não para inflar o perfil. Número e resultado só aparecem quando forem verificáveis.',
      'Cases simulados: os projetos pessoais são reconstruídos com dados fictícios, sem relação com sistemas reais do empregador. Um case só ganha página própria quando tiver código e resultado verificáveis.',
      'A experiência profissional é descrita em alto nível, sem dados internos de empregadores.',
    ],
    copyright: '© 2026 Marcelo Santos · Site criado em 2026',
  },
  en: {
    title: 'Marcelo Santos — Backend .NET and Python | AWS APIs for Financial Systems',
    description:
      'Backend software engineer in .NET and Python, APIs and AWS for financial systems that cannot afford to be wrong. 3x AWS Certified, São Paulo, Brazil.',
    nav: [
      ['About', '#sobre'], ['Cases', '#cases'], ['Experience', '#experiencia'],
      ['Stack', '#stack'], ['Certifications', '#certificacoes'], ['Blog', '/blog/'], ['Contact', '/en/contact/'],
    ],
    badge: '200 OK · Software Engineer @ Itaú Unibanco',
    h1a: 'Financial systems ', h1b: 'that cannot afford to be wrong.',
    lead: 'Backend .NET and Python on AWS for investment products — currently at Itaú Unibanco, integrating the cloud with legacy systems, with monitoring and automation. 3x AWS Certified.',
    ctaCases: 'See my work ↗', ctaTalk: "Let's talk ↗", contactPath: '/en/contact/', ctaPdf: 'Download profile as PDF ↓',
    pdf: '/assets/marcelo-santos-profile.pdf',
    stats: [
      ['9+ years', 'delivering in IT, since 2017'], ['3x AWS', 'AWS certifications'],
      ['3 cases', 'public code on GitHub'], ['Funds', 'account and order, financial domain'],
    ],
    aboutNo: '01', aboutTitle: 'About — backend .NET and Python',
    about:
      'In IT since 2017 — 9+ years from infrastructure to platform engineering. Focused on scalable backend APIs in .NET and Python on AWS cloud, integrating modern platforms with legacy systems. Analytical, technical and collaborative, always aligned with the business — today, investment products in the financial market.',
    photoAlt: 'Marcelo Santos wearing sunglasses and a light hoodie, smiling in London with Big Ben and the River Thames behind him',
    pillars: [
      ['.NET and Python APIs', 'Services and microservices in C# (.NET Core) and Python for investment products, with Clean Architecture, SOLID and testing strategies.'],
      ['AWS cloud for backend', 'Services running on ECS and Lambda behind API Gateway, with DynamoDB and S3 for persistence — all provisioned with Terraform and CloudFormation and delivered via CI/CD.'],
      ['Cloud ⇄ legacy', 'Platform evolution in hybrid environments: public and private cloud integrated with legacy systems, with monitoring and automation.'],
    ],
    expAreasNo: '02', expAreasTitle: 'Areas of expertise',
    expAreasLead: 'Problems I solve, not a tool list.',
    expAreas: [
      ['Idempotent financial APIs', 'Deposits, withdrawals and positions without processing twice: idempotency keys, business validation and predictable errors.'],
      ['Cloud and legacy integration', 'Cloud talking to legacy systems without stopping operations: files, reconciliation, DLQ and safe reprocessing.'],
      ['Observability', 'Structured logs, metrics, SLOs and alerts from the design, not after the first incident.'],
      ['Messaging and events', 'Kafka decoupling services, with retry, backoff and idempotent consumption.'],
      ['Modernization without big bang', 'Evolving platforms in verifiable steps, with IaC, CI/CD and monitoring along the way.'],
    ],
    anatomyNo: '03', anatomyTitle: 'Anatomy of a financial backend on AWS',
    anatomyLead:
      'The typical path of a request in a financial backend: from digital channels to the AWS edge, to .NET and Python services, to persistence and legacy systems. Tap each layer.',
    layers: [
      { glyph: '→', name: 'Client', sub: 'digital channels', title: 'Who is calling', text: 'The request starts in the digital channels and client applications that consume the service. The API contract has to be predictable: consumers should not have to guess how the service behaves.' },
      { glyph: '⇄', name: 'API Gateway', sub: 'AWS edge', title: 'The front door on AWS', text: 'API Gateway concentrates the edge of the services: routing, authentication and limits before the call reaches the code. Validating input here protects everything behind it.' },
      { glyph: '⚙', name: 'Services', sub: '.NET Core · Python', title: 'Where the business rules live', text: 'APIs in C# (.NET Core) and Python running in containers on ECS and Lambda functions. This is the layer that turns the investment product into code, with Clean Architecture and tests.' },
      { glyph: '▦', name: 'Data', sub: 'DynamoDB · S3 · Redis', title: 'Service persistence', text: 'DynamoDB for fast access, S3 for objects and files and Redis as cache, with relational databases such as SQL Server and PostgreSQL where the model calls for them and Kafka messaging decoupling the services. When ingestion or ETL is in the path, Glue and Firehose come in as support — the layer exists to serve the APIs, not the other way around.' },
      { glyph: '⌘', name: 'Legacy', sub: 'legacy systems', title: 'Integration with the legacy', text: 'A critical part of the work: making the modern platform talk to large-scale legacy systems, evolving both sides without interrupting operations — with IaC, CI/CD and monitoring along the way.' },
    ],
    casesNo: '04', casesTitle: 'Practical case studies: .NET, Python and AWS APIs',
    casesLead:
      'Proof of work, not a technology list: personal cases about my real domain, simulated, with fictional data and no relation to real employer systems, each in problem → decision → proof format. All three already have code published in separate public GitHub repositories — that is where the proof is checked, with no invented metrics.',
    published: 'Code published', viewCode: 'View code on GitHub ↗',
    labels: { problem: 'Problem', decision: 'Decision', proof: 'Proof' },
    cases: [
      {
        kicker: 'case 01 · flagship', title: 'Simulated conta e ordem investment fund API',
        problem: 'Show the domain I work in every day — funds, shareholders, contributions, redemptions and positions — in simulated form, with fictional data and no relation to real employer systems.',
        decision: '.NET API built from scratch with fictional data: mandatory idempotency on contributions and redemptions, business validations, automated tests and CI on GitHub Actions.',
        proof: 'Code published in a public GitHub repository, with README and documented decisions. No invented metrics.',
        tags: ['.NET Core', 'idempotency', 'tests', 'GitHub Actions'],
        url: 'https://github.com/pmarcelojr/case-fundos-conta-ordem',
      },
      {
        kicker: 'case 02', title: 'Cloud ⇄ legacy: modern API, simulated legacy',
        problem: 'Integrating modern and legacy is a central part of my financial-market career — and almost no backend portfolio shows how it is done.',
        decision: 'Simulated integration in Python: fixed-width file between the two worlds, reconciliation, divergences in a DLQ, idempotent reprocessing and retry with backoff.',
        proof: 'Code published in a public GitHub repository, with a demonstrable reconciliation and reprocessing flow. No invented metrics.',
        tags: ['Python', 'fixed-width file', 'reconciliation', 'DLQ'],
        url: 'https://github.com/pmarcelojr/case-cloud-legado',
      },
      {
        kicker: 'case 03', title: 'Observability lab',
        problem: 'Backend is invisible: whoever evaluates cannot see the system running, only the technology list.',
        decision: 'Small Python service instrumented end to end — structured logs and metrics — with a load script, SLO and documented alerts.',
        proof: 'Code published in a public GitHub repository, including a simulated post-mortem. No invented metrics.',
        tags: ['Python', 'structured logs', 'metrics', 'SLO'],
        url: 'https://github.com/pmarcelojr/case-observabilidade',
      },
    ],
    expNo: '05', expTitle: 'Experience in backend and financial markets',
    expLead:
      'In IT since 2017: from support and infrastructure at MASP to software engineering in the financial market. High-level descriptions, no internal employer data — the focus is what each stage built.',
    jobs: [
      {
        when: 'Apr/2024 — present', role: 'IT Engineering Analyst, Mid-level', org: 'Itaú Unibanco — financial market', current: true,
        bullets: [
          'Backend development for conta e ordem investment funds: evolving APIs in C# (.NET Core) and Python on ECS and Lambda, behind API Gateway.',
          'Persistence with DynamoDB and S3, connecting the cloud to large-scale legacy systems.',
          'Repeatable infrastructure with Terraform and CloudFormation and delivery via CI/CD on GitHub Actions.',
          'Monitoring and automation in a hybrid environment, technical planning and direct alignment with the business, in Scrum — Glue and Firehose as data support when the product calls for it.',
        ],
      },
      {
        when: 'Nov/2021 — Mar/2024', role: 'IT Engineering Analyst, Junior', org: 'Itaú Unibanco', current: false,
        bullets: [
          'Building and evolving .NET Core microservices for conta e ordem investment funds, in public and private cloud, with S3 and DynamoDB for persistence.',
          'CI/CD pipelines with CodePipeline and GitLab and automations in Shell Script and AWS CLI.',
          'Infrastructure described in CloudFormation — the stage when continuous delivery and cloud became routine.',
        ],
      },
      {
        when: 'Dec/2020 — Nov/2021', role: 'IT Intern', org: 'Itaú Unibanco', current: false,
        bullets: [
          'Worked in cheque custody, automating operational routines within digital transformation initiatives.',
          '.NET Core on the back end, SQL Server for data and Angular on the interface, working in Scrum.',
          'This is where backend became the center of the trajectory.',
        ],
      },
      {
        when: 'Oct/2018 — Jul/2020', role: 'IT Analyst', org: 'MASP — São Paulo Museum of Art', current: false,
        bullets: [
          'Grew from Assistant to IT Analyst at MASP — in practice, from junior to mid-level: more autonomy, with systems and services under my responsibility.',
          'Administration of the servers and systems that kept the museum running, on Azure and on-premises: Linux/Unix and Windows, monitoring, MySQL, SQL Server and PostgreSQL databases and the Protheus ERP (TOTVS), with environment improvement projects.',
          'The turning point before Itaú: the infrastructure base that today supports backend and cloud decisions.',
        ],
      },
      {
        when: 'Oct/2017 — Dec/2019', role: 'IT Assistant', org: 'MASP — São Paulo Museum of Art', current: false,
        bullets: [
          'Start of the IT trajectory, as IT Assistant — the junior equivalent at the time: support, infrastructure and day-to-day museum operations.',
          'User and network support, equipment, backups and data security.',
          'The operational and technical base that later supported infrastructure and cloud work.',
        ],
      },
    ],
    stackNo: '06', stackTitle: 'Backend stack: .NET, Python, APIs and AWS',
    stackLead:
      'All the technologies from the trajectory, separated by layer: .NET, Python, APIs and AWS at the center, with messaging, cache, observability, servers and AI sustaining the service in production. The rest is support and the base that keeps operations standing.',
    stack: [
      ['// languages and frameworks', 'Service core', ['C#', '.NET Core / .NET', 'ASP.NET Core', 'Python', 'REST APIs', 'Microservices', 'Shell Script', 'Legacy system integration', 'Angular']],
      ['// aws · compute and apis', 'Where the service runs', ['AWS', 'ECS', 'Lambda', 'API Gateway', 'EC2', 'Amazon SQS', 'IAM', 'VPC']],
      ['// messaging and data', 'Events, cache and persistence', ['DynamoDB', 'S3', 'Redis', 'Kafka', 'SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'AWS Glue', 'Amazon Data Firehose']],
      ['// cloud, iac and devops', 'Infrastructure as code and delivery', ['Terraform', 'CloudFormation', 'GitHub Actions', 'CI/CD', 'CodePipeline', 'AWS CLI', 'Git', 'GitHub', 'GitLab', 'Azure']],
      ['// observability and tests', 'Seeing the service run', ['Datadog', 'Grafana', 'Amazon CloudWatch', 'Monitoring', 'Metrics, logs and traces', 'xUnit', 'Testing strategies', 'Chaos Engineering']],
      ['// architecture and practices', 'How the system holds up', ['Clean Architecture', 'Hexagonal Architecture', 'SOLID', '12 Factors', 'GitFlow', 'Scrum', 'Kanban']],
      ['// servers and operations', 'The base that sustains everything', ['Linux', 'Windows Server', 'Unix', 'Server administration', 'Automation', 'Networks', 'Backups', 'Data security', 'Protheus (TOTVS)']],
      ['// ai and productivity', 'AI-assisted development', ['Devin Cloud', 'AI agents', 'Generative AI applied to development', 'AI automation']],
    ] as [string, string, string[]][],
    certNo: '07', certTitle: 'AWS certifications and education',
    certLead: 'Three AWS certifications on the profile — architecture, development and fundamentals — within a total of 24 certificates.',
    certs: [
      ['AWS · ASSOCIATE', 'Solutions Architect – Associate', 'Designing scalable, secure and cost-efficient architectures on AWS.'],
      ['AWS · ASSOCIATE', 'Developer – Associate', 'Developing and maintaining applications on AWS services.'],
      ['AWS · FOUNDATIONAL', 'Cloud Practitioner', 'Cloud fundamentals, services, security and the AWS shared responsibility model.'],
    ],
    alsoInProfile: 'Also on the profile',
    otherCerts: ['GitLab Certified Associate', 'Scrum Foundation Professional Certificate (SFPC) — CertiProf', 'DevOps Essentials Professional Certificate (DEPC) — CertiProf', 'Solutions Architecture Foundation / Trained', 'Chaos Engineering Trained', 'Associate Data Engineering'],
    education: [
      ['Postgraduate degree in Cloud Computing', '2023', 'Instituto de Gestão e Tecnologia da Informação (IGTI), with professional Azure and AWS bootcamps.'],
      ['Information Systems', '2018 — 2022', 'Universidade Paulista (UNIP).'],
    ],
    principlesNo: '08', principlesTitle: 'How I work',
    principlesLead: 'Four principles that show up in every system I build — at work or in personal cases.',
    principles: [
      ['Reliability is a feature', 'In financial systems, mistakes cost money and trust. Idempotency, reconciliation and tests are not decoration: they are the product.'],
      ['Legacy evolves without stopping operations', 'Modernizing is not rewriting everything: it is making the cloud talk to legacy systems while operations continue, one verifiable step at a time.'],
      ['Observability from the design', 'A service that only alerts through complaints has already failed twice. Monitoring and automation go into the design, not after the first incident.'],
      ['Decisions with explicit trade-offs', 'Clean Architecture, SOLID and 12 Factors as tools, not dogma: every choice with its cost declared and the discarded alternative recorded.'],
    ],
    recNo: '09', recTitle: 'Who worked with me',
    recQuote: 'Fast, self-taught learner: grew from IoT projects to servers, infrastructure and cloud, with teamwork and persistence as marks of the path.',
    recWho: 'Leandro Udala Reis · Tech Lead, worked with Marcelo',
    contactTitle: 'Shall we connect?',
    contactLead:
      'LinkedIn is the direct channel to talk about backend .NET and Python, APIs on AWS and legacy integration — or to follow the cases as they leave the drawing board. To speed up the conversation, say in one sentence: the context (company, project or study); the problem or opportunity; and the deadline, if there is one.',
    contactCta: 'Open LinkedIn ↗',
    footerNav: [['About', '#sobre'], ['Case studies', '#cases'], ['Experience', '#experiencia'], ['Backend stack', '#stack'], ['AWS certifications', '#certificacoes'], ['Blog', '/blog/'], ['Contact', '/en/contact/']],
    editorialTitle: 'Editorial policy',
    editorial: [
      'Original content by Marcelo Santos, written to show how I work — not to inflate the profile. Numbers and results only appear when verifiable.',
      'Simulated cases: personal projects are rebuilt with fictional data, with no relation to real employer systems. A case only gets its own page when it has verifiable code and results.',
      'Professional experience is described at a high level, with no internal employer data.',
    ],
    copyright: '© 2026 Marcelo Santos · Site created in 2026',
  },
} as const;
