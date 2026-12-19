'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';

type Project = {
	id: string;
	title: string;
	tech: string;
	url?: string;
};

type FeaturedProject = Project & {
	// Slot: public/projects/<id>.png, 16:9 (1600x900).
	image: string;
};

// Descriptions live in dictionaries/{en,pt}.ts (proj_<id>_description),
// fed from cvs/{en,pt}.md.
const FEATURED: FeaturedProject[] = [
	{
		id: 'vibeflow',
		title: 'VibeFlow',
		image: '/projects/vibeflow.png',
		tech: 'Python, FastAPI, React, TypeScript, Vite, Tauri, PyInstaller, GitHub Actions',
		url: 'https://github.com/marcusvbda/vibeflow',
	},
	{
		id: 'maison',
		title: 'Maison Móveis Planejados',
		image: '/projects/maison.png',
		tech: 'Laravel Go, Inertia, React, PostgreSQL, Docker',
		url: 'https://maisonmoveisplanejados.com.br',
	},
	{
		id: 'divercity',
		title: 'Divercity',
		image: '/projects/divercity.png',
		tech: 'Next.js, Supabase, Vercel, n8n, WAHA, OpenAI, PostgreSQL',
		url: 'https://www.divercitypark.com.br/',
	},
	{
		id: 'talentlabs',
		title: 'Talent Labs',
		image: '/projects/talentlabs.png',
		tech: 'Laravel, Filament, Reverb, OpenAI, Python',
		url: 'https://talentlabs.tech',
	},
	{
		id: 'investidor10',
		title: 'Investidor10',
		image: '/projects/investidor10.png',
		tech: 'TypeScript, React 19, Next.js, React Native, Node.js, Laravel, Redis, WebSockets, MCP',
	},
	{
		id: 'parceiro',
		title: 'Parceiro da Construção',
		image: '/projects/parceiro.png',
		tech: 'React, WordPress, Laravel, MySQL, Redis, Docker',
	},
];

const OTHERS: Project[] = [
	{
		id: 'trakk',
		title: 'Trakk',
		tech: 'Laravel, React, Inertia, PostgreSQL, MCP',
		url: 'https://trakk.mvbassalobre.com',
	},
	{
		id: 'bria',
		title: 'BRIA',
		tech: 'Next.js, Strapi',
		url: 'https://www.brazilirelandassociation.org/en',
	},
	{ id: 'vega', title: 'Vega Checkout', tech: 'Laravel, PHP, Alpine.js' },
	{
		id: 'intelbras',
		title: 'Intelbras Solar',
		tech: 'React, Node.js, MongoDB, AWS',
	},
	{
		id: 'tom',
		title: 'Tom Incorporadora',
		tech: 'Laravel, FilamentPHP, MySQL, Tailwind CSS',
	},
	{
		id: 'inteligenzia',
		title: 'Inteligenzia',
		tech: 'Laravel, FilamentPHP, MySQL, Tailwind CSS',
	},
	{
		id: 'mudascarvalho',
		title: 'Mudas Carvalho',
		tech: 'Next.js, React, TypeScript, Tailwind CSS, Vercel',
	},
	{
		id: 'orazelo',
		title: 'Orazelo',
		tech: 'React Native, TypeScript, Node.js, Firebase',
	},
	{ id: 'rh99', title: 'RH99', tech: 'Nuxt.js, Vue.js, TypeScript' },
	{
		id: 'unimed',
		title: 'Unimed SJRP',
		tech: 'Next.js, React, TypeScript, Node.js, AWS',
	},
];

const containerVariants: Variants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 24 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: 'easeOut' },
	},
};

// Shows a neutral placeholder until the image file exists.
function ProjectImage({ src, alt }: { src: string; alt: string }) {
	const [failed, setFailed] = useState(false);
	return (
		<div className="aspect-video overflow-hidden bg-muted relative">
			{!failed && (
				<Image
					src={src}
					alt={alt}
					fill
					sizes="(min-width: 768px) 50vw, 100vw"
					className="object-cover"
					onError={() => setFailed(true)}
				/>
			)}
		</div>
	);
}

function TechBadges({ tech }: { tech: string }) {
	return (
		<div className="flex flex-wrap gap-2">
			{tech.split(', ').map((item) => (
				<Badge key={item} variant="secondary">
					{item}
				</Badge>
			))}
		</div>
	);
}

export default function Projects() {
	const { t } = useLanguage();

	return (
		<section id="projects" className="section-padding bg-muted/30">
			<div className="max-width-content">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 32 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.6, ease: 'easeOut' }}
				>
					<h2 className="text-3xl md:text-4xl font-bold">
						{t('Featured Projects')}
					</h2>
				</motion.div>

				<motion.div
					className="grid md:grid-cols-2 gap-8"
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.05 }}
				>
					{FEATURED.map((project) => (
						<motion.div key={project.id} variants={cardVariants}>
							<Card className="overflow-hidden h-full flex flex-col">
								<ProjectImage src={project.image} alt={project.title} />
								<CardHeader>
									<CardTitle className="text-xl">{project.title}</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4 flex-1 flex flex-col">
									<p className="text-muted-foreground leading-relaxed">
										{t(`proj_${project.id}_description`)}
									</p>
									<TechBadges tech={project.tech} />
									{project.url && (
										<div className="mt-auto pt-2">
											<Button asChild size="sm" variant="outline">
												<a
													href={project.url}
													target="_blank"
													rel="noopener noreferrer"
												>
													<ExternalLink className="mr-2 h-4 w-4" />
													{t('View Project')}
												</a>
											</Button>
										</div>
									)}
								</CardContent>
							</Card>
						</motion.div>
					))}
				</motion.div>

				<motion.div
					className="mt-16"
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.1 }}
					transition={{ duration: 0.5, ease: 'easeOut' }}
				>
					<h3 className="text-lg font-semibold text-muted-foreground mb-4 border-b border-border pb-2">
						{t('Other projects')}
					</h3>
					<ul>
						{OTHERS.map((project) => (
							<li
								key={project.id}
								className="py-3 border-b border-border/40 last:border-0 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-6"
							>
								<div className="lg:flex-1 min-w-0">
									<p className="font-medium text-foreground">
										{project.url ? (
											<a
												href={project.url}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-1.5 hover:underline"
											>
												{project.title}
												<ExternalLink className="h-3.5 w-3.5" />
											</a>
										) : (
											project.title
										)}
									</p>
									<p className="text-sm text-muted-foreground">
										{t(`proj_other_${project.id}_description`)}
									</p>
								</div>
								<div className="flex flex-wrap gap-1.5 lg:w-[40%] lg:justify-end">
									{project.tech.split(', ').map((item) => (
										<Badge key={item} variant="secondary" className="text-xs">
											{item}
										</Badge>
									))}
								</div>
							</li>
						))}
					</ul>
				</motion.div>
			</div>
		</section>
	);
}
