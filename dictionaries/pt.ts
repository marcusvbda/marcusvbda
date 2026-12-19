// Fonte de verdade do conteúdo: /cvs/pt.md. Manter em sincronia com /dictionaries/en.ts.
const ptBR: Record<string, string> = {
	// navbar
	About: 'Sobre',
	Experience: 'Experiência',
	Projects: 'Projetos',
	Skills: 'Habilidades',
	Education: 'Formação',
	Contact: 'Contato',

	// hero
	"Hi, I'm": 'Olá, eu sou',
	hero_role:
		'Engenheiro Full Stack Sênior | Laravel, React, PostgreSQL | Desenvolvimento assistido por IA',
	location: 'Dublin, Irlanda',

	bio: 'Engenheiro full stack sênior com mais de 13 anos construindo produtos web de ponta a ponta, da arquitetura ao deploy, a maior parte em sistemas transacionais de alto volume.',

	checkCv: 'Ver meu currículo',
	cta: 'Entre em contato',
	'Scroll down to explore': 'Role para explorar',

	// about
	'About me': 'Sobre mim',

	aboutDescription:
		'Engenheiro full stack sênior com mais de 13 anos construindo produtos web de ponta a ponta, da arquitetura ao deploy, a maior parte em sistemas transacionais de alto volume.\n\nRespondo tecnicamente pela Carteira, produto de portfólio da Investidor10 que já registrou 24.000 acessos em um único dia, e conduzi a migração que preparou o produto para essa escala. Na Payt, ajudei a escalar a plataforma de pagamentos até cerca de R$6,5 milhões em volume mensal de transações no pico.\n\nEntrego com apoio de IA e reviso cada linha antes de subir: o protótipo de um cliente virou sistema completo em produção em uma semana.',

	// experience
	exp_intro:
		'Atuo como prestador de serviços (PJ), por isso alguns contratos abaixo foram simultâneos.',
	Present: 'Atual',

	exp_investidor10_company: 'Investidor10',
	exp_investidor10_role: 'Engenheiro Full Stack Sênior',
	exp_investidor10_period: 'Novembro de 2023 - Atual',
	exp_investidor10_meta: 'Remoto, contrato',
	exp_investidor10_about:
		'Plataforma de investimentos utilizada por investidores na América Latina',
	exp_investidor10_description:
		'Responsável técnico pela Carteira, produto de portfólio da plataforma, e principal referência em decisões de arquitetura e code review.\nConduzi a migração da Carteira de React Router para Next.js quando o produto parou de dar conta do crescimento: server side e cache no front, cache no backend, substituição de polling por WebSockets, otimização de queries e requisições, server components, imports assíncronos e otimização de imagens. A plataforma já registrou 24.000 acessos em um único dia.\nConstruí integrações de IA e MCP para bots e insights sobre a carteira do usuário.\nProjetei e desenvolvi o produto de Imposto de Renda para o período anual de declaração no Brasil.',
	exp_investidor10_techStack:
		'TypeScript, React 19, Next.js, React Native, Node.js, Laravel, Redis, WebSockets, MCP',

	exp_gravitylabs_company: 'Gravity Labs',
	exp_gravitylabs_role: 'Fundador e Engenheiro Full Stack',
	exp_gravitylabs_period: 'Março de 2024 - Atual',
	exp_gravitylabs_meta: 'Remoto',
	exp_gravitylabs_about:
		'Consultoria de tecnologia e IA; software sob medida, automação e agentes',
	exp_gravitylabs_description:
		'**Maison Móveis Planejados** (em produção): sistema de projeto de móveis planejados construído a partir do protótipo HTML do cliente e entregue em uma semana. Edição de projetos em 3D, lista de peças com medida final, plano de corte otimizado por chapa (guilhotina, serra, refilo e sentido do veio), etiquetas QR por peça e orçamento recalculado a partir do desenho; ficha pública da peça por QR para o montador consultar no celular. Laravel Go, Inertia/React, PostgreSQL, Docker em VPS, com 2FA e isolamento de dados por cliente.\n**Divercity** (em produção): site institucional, venda antecipada de ingressos com liberação de entrada por leitura de QR code e contratos de locação para festas com assinatura digital (Next.js, Supabase, Vercel); agente de IA no WhatsApp que atende cerca de 20 conversas por dia respondendo preços, horários e dúvidas de festas com dados em tempo real da API do site, e passa a conversa para a equipe com um resumo (n8n, WAHA, OpenAI, PostgreSQL).\nConduzo cada projeto de ponta a ponta: levantamento com o cliente, arquitetura, desenvolvimento, deploy e manutenção.',

	exp_vega_company: 'Vega Checkout',
	exp_vega_role: 'Engenheiro Full Stack',
	exp_vega_period: 'Janeiro de 2024 - Julho de 2025',
	exp_vega_meta: 'Remoto, contrato meio período',
	exp_vega_about:
		'Plataforma de checkout e pagamentos, adquirida pela Monetizze',
	exp_vega_description:
		'Concluí a migração do sistema legado em ASP.NET MVC para Laravel e Alpine.js após a aquisição pela Monetizze.\nMigrei a camada de gateways de pagamento configuráveis por cliente, com mais de 50 opções de gateway.\nMantive fluxos de pagamento de alto volume, com foco em confiabilidade das transações e estabilidade da plataforma.',

	exp_diwe_company: 'Diwe',
	exp_diwe_role: 'Engenheiro Full Stack',
	exp_diwe_period: 'Junho de 2021 - Abril de 2024',
	exp_diwe_meta: 'Remoto, contrato',
	exp_diwe_about:
		'Consultoria de software para grandes empresas brasileiras',
	exp_diwe_description:
		'Entreguei mais de 10 projetos para clientes como Unimed, Gerdau, Saint-Gobain, Adidas, Quartzolit e Intelbras, contribuindo para decisões de arquitetura em várias stacks.\nProjetei e desenvolvi o Parceiro da Construção, plataforma de treinamento e certificação para a construção civil (cursos online, avaliações automatizadas, certificados digitais) com cerca de 1.500 usuários ativos.',

	exp_payt_company: 'Payt',
	exp_payt_role: 'Engenheiro Full Stack',
	exp_payt_period: 'Outubro de 2018 - Outubro de 2023',
	exp_payt_meta: 'Remoto, contrato',
	exp_payt_about:
		'Fintech focada em infraestrutura para processamento de pagamentos',
	exp_payt_description:
		'Desenvolvi a plataforma principal de pagamentos em um time de cinco desenvolvedores: processamento de transações, retentativas, webhooks, integrações com provedores e filas assíncronas.\nAjudei a escalar a plataforma desde o MVP até aproximadamente R$6,5 milhões em volume mensal de transações no pico.\nConstruí fluxos antifraude que, em conjunto com o processo de pós-venda e suporte da empresa, reduziram em mais de 60% os casos de fraude e chargeback.',

	exp_volunteering_label: 'Voluntariado',
	exp_bria_role: 'Engenheiro de Software e Desenvolvedor de Produto',
	exp_bria_company: 'Brazil Ireland Association (BRIA), Dublin',
	exp_bria_period: 'Janeiro de 2026 - Atual',
	exp_bria_description:
		'Construí o site institucional multilíngue da BRIA com Next.js e Strapi (responsivo, otimizado para SEO, com conteúdo gerenciado pela equipe sem código) e desenvolvo ferramentas internas e integrações para as operações da associação, trabalhando direto com stakeholders.',

	'Earlier Experience': 'Experiência anterior',
	exp_umar_role: 'Software Owner (desenvolvedor full stack de CRM)',
	exp_umar_company: 'Universidade de Marília',
	exp_umar_period: '2017 - 2023',
	exp_copysupply_role: 'Desenvolvedor de Software (ASP.NET MVC)',
	exp_copysupply_company: 'Copy Supply',
	exp_copysupply_period: '2017 - 2018',
	exp_aliveit_role: 'Desenvolvedor (PHP, C++, Firebird)',
	exp_aliveit_company: 'Alive IT',
	exp_aliveit_period: '2014 - 2017',
	exp_masterel_role: 'Desenvolvedor C++',
	exp_masterel_company: 'Mastersel',
	exp_masterel_period: '2010 - 2013',

	// projects
	'Featured Projects': 'Projetos',
	'Other projects': 'Outros projetos',
	'View Project': 'Ver projeto',

	proj_vibeflow_description:
		'App desktop para planejar e executar trabalho com ferramentas de IA na própria máquina. Organiza o trabalho em fluxos e tarefas, acompanha cada execução por um terminal em WebSocket e só conclui um fluxo depois da aprovação do código, comparando snapshots em git tirados antes e depois sem nunca escrever no repositório do projeto.',
	proj_maison_description:
		'Sistema de projeto de móveis planejados construído a partir do protótipo HTML do cliente e entregue em uma semana. Reúne edição de projetos em 3D, lista de peças com medida final, plano de corte otimizado por chapa, etiquetas QR por peça e orçamento recalculado a partir do desenho. A ficha pública da peça, aberta por QR, permite ao montador consultar no celular.',
	proj_divercity_description:
		'Site institucional, venda antecipada de ingressos com liberação de entrada por leitura de QR code e contratos de locação para festas com assinatura digital. Um agente de IA no WhatsApp atende cerca de 20 conversas por dia respondendo preços, horários e dúvidas de festas com dados em tempo real da API do site, e passa a conversa para a equipe com um resumo.',
	proj_talentlabs_description:
		'Produto da Gravity Labs, plataforma de busca de vagas com 250 usuários e mais de 25.000 vagas já coletadas. Coleta vagas de várias fontes, usa um LLM para extrair dados estruturados de cada uma e adapta currículo e carta de apresentação para a vaga escolhida.',
	proj_investidor10_description:
		'Responsável técnico pela Carteira, produto de portfólio da Investidor10, e principal referência em decisões de arquitetura e code review. Conduzi a migração de React Router para Next.js e construí integrações de IA e MCP para bots e insights sobre a carteira do usuário. A plataforma já registrou 24.000 acessos em um único dia.',
	proj_parceiro_description:
		'Plataforma de treinamento e certificação para a construção civil (cursos online, avaliações automatizadas, certificados digitais) com cerca de 1.500 usuários ativos. Desenvolvida na Diwe, consultoria de software para grandes empresas brasileiras.',

	proj_other_trakk_description:
		'App de metas e tarefas com servidor MCP próprio, para assistentes de IA lerem e atualizarem as metas. Em produção e em uso diário.',
	proj_other_bria_description:
		'Site institucional multilíngue: responsivo, otimizado para SEO, com conteúdo gerenciado pela equipe sem código.',
	proj_other_vega_description:
		'Migração do sistema de checkout legado em ASP.NET MVC para Laravel e Alpine.js, incluindo a camada de gateways de pagamento por cliente.',
	proj_other_intelbras_description:
		'Ferramentas de dimensionamento de painéis solares, cálculo de ROI, captura de leads e integração com CRM.',
	proj_other_tom_description:
		'App administrativo para uma incorporadora: dashboards, gestão de documentos, comunicação com clientes e registros de projetos.',
	proj_other_inteligenzia_description:
		'Portal do cliente com status de projetos, relatórios de desempenho e mensagens entre cliente e agência.',
	proj_other_mudascarvalho_description:
		'Site de um viveiro de mudas familiar: história, mudas disponíveis e práticas de cultivo sustentável.',
	proj_other_orazelo_description:
		'App cristão de saúde mental e autoconhecimento para Google Play e App Store.',
	proj_other_rh99_description:
		'Rede profissional para especialistas e gestores de RH: perfis, publicações, discussões e oportunidades de recrutamento.',
	proj_other_unimed_description:
		'Portal de serviços com informações de planos e serviços online para clientes, profissionais de saúde e parceiros.',

	// education
	edu_degree_label: 'Formação',
	edu_unimar_title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
	edu_unimar_description: 'Universidade de Marília (UNIMAR) | 2013 - 2016',

	edu_certs_label: 'Certificados',
	edu_awsPromptEngineering_title: 'Essentials of Prompt Engineering',
	edu_awsPromptEngineering_description: 'AWS | dez. 2026',
	edu_deepLearning_title:
		'Supervised Machine Learning: Regression and Classification',
	edu_deepLearning_description: 'DeepLearning.AI e Stanford, Coursera',
	edu_harvardX_title: "CS50's Introduction to AI with Python",
	edu_harvardX_description: 'Harvard, edX',
	edu_futureLearning_title:
		'English for Career Development, nível C1, 3 x 25 semanas',
	edu_futureLearning_description: 'Future Learning Dublin',

	edu_languages_label: 'Idiomas',
	edu_languages_value:
		'Português (nativo), inglês (profissional fluente; cursos de nível C1 em Dublin)',

	// skills
	'Skills & Technologies': 'Principais Competências',

	skills_languages_label: 'Linguagens',
	skills_languages_skills: 'TypeScript, JavaScript, PHP, Python',
	skills_frontend_label: 'Frontend',
	skills_frontend_skills:
		'React, Next.js, Nuxt, Vue, React Native, Tailwind CSS',
	skills_backend_label: 'Backend',
	skills_backend_skills:
		'Laravel (PHP), Laravel Go, Node.js, NestJS, Django, FastAPI, APIs REST, microsserviços, filas e sistemas orientados a eventos',
	skills_ai_label: 'IA',
	skills_ai_skills:
		'desenvolvimento assistido por IA, agentes com LLM, tool calling, MCP, n8n, APIs da OpenAI e da Anthropic',
	skills_data_label: 'Dados e infraestrutura',
	skills_data_skills:
		'PostgreSQL, MySQL, MongoDB, Redis, Docker, GitHub Actions, Vercel, Supabase',

	// contact
	'Get in Touch': 'Entre em Contato',
	"Let's Build Something Great": 'Vamos trabalhar juntos',

	contactDescription:
		'Disponível para trabalho remoto, contratado como PJ (B2B). Baseado em Dublin, com sobreposição de fuso com Europa e Américas.',

	Location: 'Localização',
	Phone: 'WhatsApp',

	contactLocationValue: 'Dublin, Irlanda',
	contactPhoneValue: '+55 14 99676 6177',

	// footer
	'All rights reserved': 'Todos os direitos reservados',

	'Built with React, TypeScript & Tailwind CSS':
		'Desenvolvido com React, TypeScript & Tailwind CSS',

	// misc
	Email: 'Email',
};

export default ptBR;
