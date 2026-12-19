'use client';

import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';
import { motion, type Variants } from 'framer-motion';

// Copy lives in dictionaries/{en,pt}.ts, fed from cvs/{en,pt}.md.
const DEGREES = ['unimar'];
const CERTIFICATIONS = [
	'awsPromptEngineering',
	'deepLearning',
	'harvardX',
	'futureLearning',
];

const containerVariants: Variants = {
	hidden: {},
	visible: {
		transition: { staggerChildren: 0.12 },
	},
};

const cardVariants: Variants = {
	hidden: { opacity: 0, x: -40 },
	visible: {
		opacity: 1,
		x: 0,
		transition: { duration: 0.55, ease: 'easeOut' },
	},
};

export default function Content() {
	const { t } = useLanguage();

	return (
		<section id="education" className="section-padding">
			<div className="max-width-content">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 32 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.6, ease: 'easeOut' }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						{t('Education')}
					</h2>
				</motion.div>

				<motion.div
					className="space-y-10"
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
				>
					{[
						{ label: 'edu_degree_label', ids: DEGREES },
						{ label: 'edu_certs_label', ids: CERTIFICATIONS },
					].map((group) => (
						<div key={group.label} className="space-y-4">
							<h3 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
								{t(group.label)}
							</h3>
							<div className="grid gap-4">
								{group.ids.map((id) => (
									<motion.div key={`edu_${id}`} variants={cardVariants}>
										<motion.div
											whileHover={{ scale: 1.01, x: 6 }}
											transition={{ type: 'spring', stiffness: 250, damping: 22 }}
										>
											<Card>
												<CardHeader>
													<CardTitle className="text-xl">
														{t(`edu_${id}_title`)}
													</CardTitle>
													<p className="text-sm text-muted-foreground">
														{t(`edu_${id}_description`)}
													</p>
												</CardHeader>
											</Card>
										</motion.div>
									</motion.div>
								))}
							</div>
						</div>
					))}
					<div className="space-y-4">
						<h3 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
							{t('edu_languages_label')}
						</h3>
						<p className="text-muted-foreground">{t('edu_languages_value')}</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
