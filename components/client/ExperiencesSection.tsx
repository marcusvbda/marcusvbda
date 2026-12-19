'use client';

import { Briefcase, ExternalLink } from 'lucide-react';
import { Fragment, ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/language-context';
import { motion, type Variants } from 'framer-motion';

// All copy lives in dictionaries/{en,pt}.ts, fed from cvs/{en,pt}.md.
const EXPERIENCES: Array<{
	id: string;
	techStack?: boolean;
	url?: string;
}> = [
	{ id: 'investidor10', techStack: true },
	{ id: 'gravitylabs', url: 'https://www.gravitylabs.com.br/' },
	{ id: 'vega' },
	{ id: 'diwe' },
	{ id: 'payt' },
];

const EARLIER_IDS = ['umar', 'copysupply', 'aliveit', 'masterel'];

const containerVariants: Variants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.55, ease: 'easeOut' },
	},
};

const listVariants: Variants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.08 } },
};

const rowVariants: Variants = {
	hidden: { opacity: 0, x: -16 },
	visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// Renders **bold** segments from the dictionary text.
function renderInline(text: string): ReactNode {
	return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
		part.startsWith('**') && part.endsWith('**') ? (
			<strong key={i} className="text-foreground font-semibold">
				{part.slice(2, -2)}
			</strong>
		) : (
			<Fragment key={i}>{part}</Fragment>
		),
	);
}

export default function Experiences(): ReactNode {
	const { t } = useLanguage();

	return (
		<section id="experience" className="section-padding">
			<div className="max-width-content">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 32 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.6, ease: 'easeOut' }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						{t('Experience')}
					</h2>
					<p className="text-muted-foreground max-w-2xl mx-auto">
						{t('exp_intro')}
					</p>
				</motion.div>

				<motion.div
					className="space-y-8 grid"
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
				>
					{EXPERIENCES.map((exp) => (
						<motion.div key={`xp_${exp.id}`} variants={cardVariants}>
							<motion.div
								whileHover={{ scale: 1.01, y: -3 }}
								transition={{ type: 'spring', stiffness: 250, damping: 22 }}
							>
								<Card>
									<CardHeader>
										<div className="space-y-1">
											<CardTitle className="text-2xl flex items-center gap-2">
												<Briefcase className="h-5 w-5 text-accent" />
												{exp.url ? (
													<a
														href={exp.url}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex items-center gap-2 hover:underline"
													>
														{t(`exp_${exp.id}_company`)}
														<ExternalLink className="h-4 w-4" />
													</a>
												) : (
													t(`exp_${exp.id}_company`)
												)}
											</CardTitle>
											<p className="text-lg font-semibold text-accent">
												{t(`exp_${exp.id}_role`)}
											</p>
											<p className="text-sm text-muted-foreground">
												{t(`exp_${exp.id}_period`)}
												{' · '}
												{t(`exp_${exp.id}_meta`)}
											</p>
											<p className="text-sm text-muted-foreground">
												{t(`exp_${exp.id}_about`)}
											</p>
										</div>
									</CardHeader>
									<CardContent className="space-y-4">
										<ul className="space-y-2 text-muted-foreground leading-relaxed">
											{t(`exp_${exp.id}_description`)
												.split('\n')
												.map((line: string, i: number) => (
													<li key={i} className="flex gap-2">
														<span aria-hidden>•</span>
														<span>{renderInline(line)}</span>
													</li>
												))}
										</ul>
										{exp.techStack && (
											<div className="flex flex-wrap gap-2">
												{t(`exp_${exp.id}_techStack`)
													.split(', ')
													.map((tech: string) => (
														<Badge key={tech} variant="secondary">
															{tech}
														</Badge>
													))}
											</div>
										)}
									</CardContent>
								</Card>
							</motion.div>
						</motion.div>
					))}
				</motion.div>

				<motion.div
					className="mt-12"
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5, ease: 'easeOut' }}
				>
					<h3 className="text-lg font-semibold text-muted-foreground mb-6 border-b border-border pb-2">
						{t('exp_volunteering_label')}
					</h3>
					<div className="space-y-1 pb-8">
						<p>
							<span className="font-medium text-foreground">
								{t('exp_bria_company')}
							</span>
							<span className="text-muted-foreground">
								{' · '}
								<span className="text-accent text-sm">{t('exp_bria_role')}</span>
								{' · '}
								<span className="text-sm">{t('exp_bria_period')}</span>
							</span>
						</p>
						<p className="text-muted-foreground leading-relaxed">
							{t('exp_bria_description')}
						</p>
					</div>

					<h3 className="text-lg font-semibold text-muted-foreground mb-6 border-b border-border pb-2">
						{t('Earlier Experience')}
					</h3>
					<motion.div
						className="space-y-4"
						variants={listVariants}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.1 }}
					>
						{EARLIER_IDS.map((id) => (
							<motion.div
								key={`xp_${id}`}
								variants={rowVariants}
								className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 border-b border-border/40 last:border-0"
							>
								<div>
									<span className="font-medium text-foreground">
										{t(`exp_${id}_company`)}
									</span>
									<span className="text-muted-foreground">
										{' · '}
										<span className="text-accent text-sm">
											{t(`exp_${id}_role`)}
										</span>
									</span>
								</div>
								<span className="text-sm text-muted-foreground whitespace-nowrap">
									{t(`exp_${id}_period`)}
								</span>
							</motion.div>
						))}
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
