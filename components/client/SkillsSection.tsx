'use client';

import { useLanguage } from '@/contexts/language-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, type Variants } from 'framer-motion';

// Labels and items live in dictionaries/{en,pt}.ts (skills_<id>_label / _skills),
// fed from cvs/{en,pt}.md.
const SKILL_IDS = ['languages', 'frontend', 'backend', 'ai', 'data'];

const containerVariants: Variants = {
	hidden: {},
	visible: {
		transition: { staggerChildren: 0.1 },
	},
};

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 30, scale: 0.95 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.5, ease: 'easeOut' },
	},
};

const badgeVariants: Variants = {
	hidden: { opacity: 0, scale: 0.8 },
	visible: { opacity: 1, scale: 1 },
};

export default function Skills() {
	const { t } = useLanguage();

	return (
		<section id="skills" className="section-padding">
			<div className="max-width-content">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 32 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.6, ease: 'easeOut' }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						{t('Skills & Technologies')}
					</h2>
				</motion.div>

				<motion.div
					className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
				>
					{SKILL_IDS.map((id) => {
						const skills = t(`skills_${id}_skills`)
							.split(',')
							.map((x: string) => x.trim())
							.filter(Boolean);
						return (
							<motion.div
								key={id}
								variants={cardVariants}
								whileHover={{ scale: 1.04, y: -5 }}
								transition={{ type: 'spring', stiffness: 220, damping: 20 }}
							>
								<Card className="h-full">
									<CardHeader>
										<CardTitle>{t(`skills_${id}_label`)}</CardTitle>
									</CardHeader>
									<CardContent>
										<motion.div
											className="flex flex-wrap gap-2"
											variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
										>
											{skills.map((skill: string) => (
												<motion.div key={`skill_${id}_${skill}`} variants={badgeVariants}>
													<Badge variant="secondary">{skill}</Badge>
												</motion.div>
											))}
										</motion.div>
									</CardContent>
								</Card>
							</motion.div>
						);
					})}
				</motion.div>
			</div>
		</section>
	);
}
