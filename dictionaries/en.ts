// Content source of truth: /cvs/en.md. Keep in sync with /dictionaries/pt.ts.
const en: Record<string, string> = {
	// navbar
	About: 'About',
	Experience: 'Experience',
	Projects: 'Projects',
	Skills: 'Skills',
	Education: 'Education',
	Contact: 'Contact',

	// hero
	"Hi, I'm": "Hi, I'm",
	hero_role:
		'Senior Full Stack Engineer | Laravel, React, PostgreSQL | AI-assisted development',
	location: 'Dublin, Ireland',

	bio: 'Senior full stack engineer with 13+ years building web products end to end, from architecture to deployment, mostly on high-volume transactional systems.',

	checkCv: 'Check my CV',
	cta: 'Get in touch',
	'Scroll down to explore': 'Scroll down to explore',

	// about
	'About me': 'About me',

	aboutDescription:
		'Senior full stack engineer with 13+ years building web products end to end, from architecture to deployment, mostly on high-volume transactional systems.\n\nI am the technical owner of Carteira, Investidor10\'s portfolio product, which has reached 24,000 visits in a single day, and I led the migration that prepared it for that scale. At Payt, I helped scale the payment platform to approximately R$6.5M (~US$1.3M) in peak monthly transaction volume.\n\nI ship with AI assistance and review every line before it goes out: a client\'s prototype became a complete system in production in one week.',

	// experience
	exp_intro:
		'I work as an independent contractor (B2B), so some of the engagements below overlapped.',
	Present: 'Present',

	exp_investidor10_company: 'Investidor10',
	exp_investidor10_role: 'Senior Full Stack Engineer',
	exp_investidor10_period: 'November 2023 - Present',
	exp_investidor10_meta: 'Remote, contract',
	exp_investidor10_about:
		'Investment platform used by investors across Latin America',
	exp_investidor10_description:
		"Technical owner of Carteira, the platform's portfolio product, and the main reference for architecture decisions and code review.\nLed Carteira's migration from React Router to Next.js once the product stopped keeping up with growth: server-side rendering and caching on the front end, backend caching, polling replaced by WebSockets, query and request optimisation, server components, async imports and image optimisation. The platform has reached 24,000 visits in a single day.\nBuilt AI and MCP integrations for bots and portfolio insights.\nDesigned and developed the Income Tax product for Brazil's annual tax season.",
	exp_investidor10_techStack:
		'TypeScript, React 19, Next.js, React Native, Node.js, Laravel, Redis, WebSockets, MCP',

	exp_gravitylabs_company: 'Gravity Labs',
	exp_gravitylabs_role: 'Founder and Full Stack Engineer',
	exp_gravitylabs_period: 'March 2024 - Present',
	exp_gravitylabs_meta: 'Remote',
	exp_gravitylabs_about:
		'Technology and AI consultancy: custom software, automation and agents',
	exp_gravitylabs_description:
		"**Maison Móveis Planejados** (in production): a design system for custom furniture, built from the client's HTML prototype and delivered in one week. 3D project editing, a parts list with final measurements, a cutting plan optimised per sheet (guillotine cuts, blade kerf, trim and grain direction), a QR label per part and a quote recalculated from the drawing; a public per-part page opened by QR so the installer can check it on a phone. Laravel Go, Inertia/React, PostgreSQL, Docker on a VPS, with 2FA and per-client data isolation.\n**Divercity** (in production): institutional website, advance ticket sales with QR-code entry validation and party rental contracts with digital signature (Next.js, Supabase, Vercel); a WhatsApp AI agent handling around 20 conversations a day, answering prices, opening hours and party questions with live data from the site's API and handing conversations to staff with a summary (n8n, WAHA, OpenAI, PostgreSQL).\nI run each project end to end: requirements with the client, architecture, development, deployment and maintenance.",

	exp_vega_company: 'Vega Checkout',
	exp_vega_role: 'Full Stack Engineer',
	exp_vega_period: 'January 2024 - July 2025',
	exp_vega_meta: 'Remote, part-time contract',
	exp_vega_about:
		'Checkout and payments platform, acquired by Monetizze',
	exp_vega_description:
		'Completed the migration of the legacy ASP.NET MVC system to Laravel and Alpine.js after the Monetizze acquisition.\nMigrated the per-client configurable payment gateway layer, covering more than 50 gateway options.\nMaintained high-volume payment flows, focusing on transaction reliability and platform stability.',

	exp_diwe_company: 'Diwe',
	exp_diwe_role: 'Full Stack Engineer',
	exp_diwe_period: 'June 2021 - April 2024',
	exp_diwe_meta: 'Remote, contract',
	exp_diwe_about:
		'Software consultancy serving large Brazilian organisations',
	exp_diwe_description:
		'Delivered more than 10 projects for clients including Unimed, Gerdau, Saint-Gobain, Adidas, Quartzolit and Intelbras, contributing to architecture decisions across several stacks.\nDesigned and developed Parceiro da Construção, a training and certification platform for the construction industry (online courses, automated assessments, digital certificates) with about 1,500 active users.',

	exp_payt_company: 'Payt',
	exp_payt_role: 'Full Stack Engineer',
	exp_payt_period: 'October 2018 - October 2023',
	exp_payt_meta: 'Remote, contract',
	exp_payt_about: 'Fintech focused on payment processing infrastructure',
	exp_payt_description:
		'Developed the core payment platform in a team of five developers: transaction processing, retries, webhooks, provider integrations and asynchronous queues.\nHelped scale the platform from MVP to approximately R$6.5M (~US$1.3M) in peak monthly transaction volume.\nBuilt anti-fraud workflows that, together with the company\'s post-sale and support process, cut fraud and chargeback cases by more than 60%.',

	exp_volunteering_label: 'Volunteering',
	exp_bria_role: 'Software Engineer and Product Developer',
	exp_bria_company: 'Brazil Ireland Association (BRIA), Dublin',
	exp_bria_period: 'January 2026 - Present',
	exp_bria_description:
		"Built BRIA's multilingual institutional website with Next.js and Strapi (responsive, SEO-friendly, with content the team manages without code), and build internal tools and integrations for the association's operations, working directly with stakeholders.",

	'Earlier Experience': 'Earlier experience',
	exp_umar_role: 'Software Owner (CRM full stack developer)',
	exp_umar_company: 'Universidade de Marília',
	exp_umar_period: '2017 - 2023',
	exp_copysupply_role: 'Software Developer (ASP.NET MVC)',
	exp_copysupply_company: 'Copy Supply',
	exp_copysupply_period: '2017 - 2018',
	exp_aliveit_role: 'Developer (PHP, C++, Firebird)',
	exp_aliveit_company: 'Alive IT',
	exp_aliveit_period: '2014 - 2017',
	exp_masterel_role: 'C++ Developer',
	exp_masterel_company: 'Mastersel',
	exp_masterel_period: '2010 - 2013',

	// projects
	'Featured Projects': 'Projects',
	'Other projects': 'Other projects',
	'View Project': 'View project',

	proj_vibeflow_description:
		"A desktop app for planning and running work with AI tools on your own machine. It organises work into flows and tasks, follows each run through a WebSocket terminal, and only completes a flow after the code is approved, comparing git snapshots taken before and after without ever writing to the project's own repository.",
	proj_maison_description:
		"A design system for custom furniture, built from the client's HTML prototype and delivered in one week. It covers 3D project editing, a parts list with final measurements, a cutting plan optimised per sheet, a QR label per part and a quote recalculated from the drawing. A public per-part page opened by QR lets the installer check it on a phone.",
	proj_divercity_description:
		"Institutional website, advance ticket sales with QR-code entry validation and party rental contracts with digital signature. A WhatsApp AI agent handles around 20 conversations a day, answering prices, opening hours and party questions with live data from the site's API, and hands conversations to staff with a summary.",
	proj_talentlabs_description:
		'A Gravity Labs product, a job-search platform with 250 users and more than 25,000 postings collected. It gathers postings from several sources, uses an LLM to extract structured data from each one, and adapts the CV and cover letter to the chosen role.',
	proj_investidor10_description:
		"Technical owner of Carteira, Investidor10's portfolio product, and the main reference for architecture decisions and code review. Led its migration from React Router to Next.js, and built AI and MCP integrations for bots and portfolio insights. The platform has reached 24,000 visits in a single day.",
	proj_parceiro_description:
		'A training and certification platform for the construction industry (online courses, automated assessments, digital certificates) with about 1,500 active users. Built at Diwe, a software consultancy serving large Brazilian organisations.',

	proj_other_trakk_description:
		'A goals and tasks app with its own MCP server, so AI assistants can read and update the goals. In production and in daily use.',
	proj_other_bria_description:
		'Multilingual institutional website: responsive, SEO-friendly, with content the team manages without code.',
	proj_other_vega_description:
		'Migration of the legacy ASP.NET MVC checkout system to Laravel and Alpine.js, including the per-client payment gateway layer.',
	proj_other_intelbras_description:
		'Tools for solar panel sizing, ROI calculations, lead capture and CRM integration.',
	proj_other_tom_description:
		'Admin app for a real estate developer: dashboards, document management, client communications and project records.',
	proj_other_inteligenzia_description:
		'Client portal with project status, performance reports and client-agency messages.',
	proj_other_mudascarvalho_description:
		'Website for a family-owned plant nursery: history, available seedlings and sustainable growing practices.',
	proj_other_orazelo_description:
		'Christian mental health and self-knowledge app for Google Play and the App Store.',
	proj_other_rh99_description:
		'Professional network for HR specialists and managers: profiles, posts, discussions and recruitment opportunities.',
	proj_other_unimed_description:
		'Service portal with plan information and online services for clients, healthcare professionals and partners.',

	// education
	edu_degree_label: 'Education',
	edu_unimar_title:
		'Technologist Degree (Tecnólogo) in Systems Analysis and Development',
	edu_unimar_description:
		'Universidade de Marília (UNIMAR), Brazil | 2013 - 2016',

	edu_certs_label: 'Certifications',
	edu_awsPromptEngineering_title: 'Essentials of Prompt Engineering',
	edu_awsPromptEngineering_description: 'AWS | Dec 2026',
	edu_deepLearning_title:
		'Supervised Machine Learning: Regression and Classification',
	edu_deepLearning_description: 'DeepLearning.AI & Stanford, Coursera',
	edu_harvardX_title: "CS50's Introduction to AI with Python",
	edu_harvardX_description: 'Harvard, edX',
	edu_futureLearning_title:
		'English for Career Development, C1 level, 3 x 25 weeks',
	edu_futureLearning_description: 'Future Learning Dublin',

	edu_languages_label: 'Languages',
	edu_languages_value:
		'Portuguese (native), English (full professional; C1-level coursework in Dublin)',

	// skills
	'Skills & Technologies': 'Core Skills',

	skills_languages_label: 'Languages',
	skills_languages_skills: 'TypeScript, JavaScript, PHP, Python',
	skills_frontend_label: 'Frontend',
	skills_frontend_skills:
		'React, Next.js, Nuxt, Vue, React Native, Tailwind CSS',
	skills_backend_label: 'Backend',
	skills_backend_skills:
		'Laravel (PHP), Laravel Go, Node.js, NestJS, Django, FastAPI, REST APIs, microservices, queues and event-driven systems',
	skills_ai_label: 'AI',
	skills_ai_skills:
		'AI-assisted development, LLM agents, tool calling, MCP, n8n, OpenAI and Anthropic APIs',
	skills_data_label: 'Data & infrastructure',
	skills_data_skills:
		'PostgreSQL, MySQL, MongoDB, Redis, Docker, GitHub Actions, Vercel, Supabase',

	// contact
	'Get in Touch': 'Get in Touch',
	"Let's Build Something Great": "Let's work together",

	contactDescription:
		'Available for remote work as an independent contractor (B2B). Based in Dublin, with timezone overlap across Europe and the Americas.',

	Location: 'Location',
	Phone: 'WhatsApp',

	contactLocationValue: 'Dublin, Ireland',
	contactPhoneValue: '+353 83 881 8967',

	// footer
	'All rights reserved': 'All rights reserved',

	'Built with React, TypeScript & Tailwind CSS':
		'Built with React, TypeScript & Tailwind CSS',

	// misc
	Email: 'Email',
};

export default en;
