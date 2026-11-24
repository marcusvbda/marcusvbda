import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { renderToBuffer } from '@react-pdf/renderer';
import { readFileSync } from 'fs';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import React from 'react';

type Segment = { bold: boolean; text: string };

type Node =
	| { type: 'h1'; text: string }
	| { type: 'h2'; text: string }
	| { type: 'h3'; text: string }
	| { type: 'bullet'; segments: Segment[] }
	| { type: 'paragraph'; segments: Segment[] }
	| { type: 'blank' };

function parseInline(text: string): Segment[] {
	const segments: Segment[] = [];
	const parts = text.split(/(\*\*[^*]+\*\*)/);
	for (const part of parts) {
		if (part.startsWith('**') && part.endsWith('**')) {
			segments.push({ bold: true, text: part.slice(2, -2) });
		} else if (part) {
			segments.push({ bold: false, text: part });
		}
	}
	return segments;
}

function parseMarkdown(content: string): Node[] {
	const nodes: Node[] = [];
	for (const line of content.split('\n')) {
		const t = line.trim();
		if (t.startsWith('# ')) nodes.push({ type: 'h1', text: t.slice(2) });
		else if (t.startsWith('## ')) nodes.push({ type: 'h2', text: t.slice(3) });
		else if (t.startsWith('### ')) nodes.push({ type: 'h3', text: t.slice(4) });
		else if (t.startsWith('- ') || t.startsWith('* '))
			nodes.push({ type: 'bullet', segments: parseInline(t.slice(2)) });
		else if (t === '') nodes.push({ type: 'blank' });
		else nodes.push({ type: 'paragraph', segments: parseInline(t) });
	}
	return nodes;
}

const styles = StyleSheet.create({
	page: {
		paddingVertical: 24,
		paddingHorizontal: 40,
		fontFamily: 'Helvetica',
		fontSize: 9,
		color: '#111111',
		lineHeight: 1.25,
	},
	h1: {
		fontSize: 20,
		fontFamily: 'Helvetica-Bold',
		lineHeight: 1.4,
		marginBottom: 4,
		color: '#000000',
	},
	h2: {
		fontSize: 11,
		fontFamily: 'Helvetica-Bold',
		marginTop: 7,
		marginBottom: 3,
		paddingBottom: 3,
		borderBottomWidth: 0.75,
		borderBottomColor: '#bbbbbb',
		color: '#222222',
		textTransform: 'uppercase',
		letterSpacing: 0.8,
	},
	h3: {
		fontSize: 10.5,
		fontFamily: 'Helvetica-Bold',
		marginTop: 5,
		marginBottom: 1,
		color: '#333333',
	},
	paragraph: {
		marginBottom: 3,
	},
	bullet: {
		marginLeft: 14,
		marginBottom: 2,
	},
	bold: {
		fontFamily: 'Helvetica-Bold',
	},
	blank: {
		marginBottom: 1,
	},
});

function renderSegments(segments: Segment[]) {
	return segments.map((seg, i) =>
		seg.bold ? (
			<Text key={i} style={styles.bold}>
				{seg.text}
			</Text>
		) : (
			<Text key={i}>{seg.text}</Text>
		)
	);
}

function CVDocument({ nodes }: { nodes: Node[] }) {
	return (
		<Document>
			<Page size="A4" style={styles.page}>
				{nodes.map((node, i) => {
					if (node.type === 'h1') {
						return (
							<Text key={i} style={styles.h1}>
								{node.text}
							</Text>
						);
					}
					if (node.type === 'h2') {
						return (
							<Text key={i} style={styles.h2}>
								{node.text}
							</Text>
						);
					}
					if (node.type === 'h3') {
						return (
							<Text key={i} style={styles.h3} minPresenceAhead={60}>
								{node.text}
							</Text>
						);
					}
					if (node.type === 'paragraph') {
						return (
							<View key={i} style={styles.paragraph}>
								<Text>{renderSegments(node.segments)}</Text>
							</View>
						);
					}
					if (node.type === 'bullet') {
						return (
							<View key={i} style={styles.bullet}>
								<Text>• {renderSegments(node.segments)}</Text>
							</View>
						);
					}
					return <View key={i} style={styles.blank} />;
				})}
			</Page>
		</Document>
	);
}

type Availability = 'contract' | 'fulltime';

// Optional availability line, added to the end of the Summary only when the
// caller asks for it (?availability=contract|fulltime). Omitted by default so
// each CV is tailored to the kind of role it is sent for.
const AVAILABILITY: Record<'en' | 'pt', Record<Availability, string>> = {
	en: {
		contract:
			'Available for remote contract work (B2B invoicing), part-time or full-time, with European and Brazilian time-zone overlap.',
		fulltime:
			'Available for full-time remote roles, with European and Brazilian time-zone overlap.',
	},
	pt: {
		contract:
			'Disponível para contratos remotos (PJ, com nota fiscal), meio período ou tempo integral, com sobreposição de fuso com Europa e Brasil.',
		fulltime:
			'Disponível para posições remotas em tempo integral, com sobreposição de fuso com Europa e Brasil.',
	},
};

function withAvailability(nodes: Node[], text: string): Node[] {
	const h2Indexes = nodes.flatMap((n, i) => (n.type === 'h2' ? [i] : []));
	// Insert right before the section that follows the Summary.
	const insertAt = h2Indexes[1];
	if (insertAt === undefined) return nodes;
	return [
		...nodes.slice(0, insertAt),
		{ type: 'paragraph', segments: [{ bold: false, text }] },
		{ type: 'blank' },
		...nodes.slice(insertAt),
	];
}

export async function GET(request: NextRequest) {
	const lang = request.nextUrl.searchParams.get('lang') ?? 'en';
	const safeLang = ['en', 'pt'].includes(lang) ? lang : 'en';
	const availability = request.nextUrl.searchParams.get('availability');

	let content: string;
	try {
		content = readFileSync(
			join(process.cwd(), 'cvs', `${safeLang}.md`),
			'utf-8'
		);
	} catch {
		return NextResponse.json({ error: 'CV file not found' }, { status: 404 });
	}

	let nodes = parseMarkdown(content);
	if (availability === 'contract' || availability === 'fulltime') {
		nodes = withAvailability(
			nodes,
			AVAILABILITY[safeLang as 'en' | 'pt'][availability],
		);
	}
	const buffer = await renderToBuffer(<CVDocument nodes={nodes} />);
	const filename = `Marcus_Vinicius_Bassalobre_Software_Engineer_${safeLang.toUpperCase()}.pdf`;

	return new NextResponse(new Uint8Array(buffer), {
		headers: {
			'Content-Type': 'application/pdf',
			'Content-Disposition': `attachment; filename="${filename}"`,
		},
	});
}
