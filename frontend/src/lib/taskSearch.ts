// Board search: every word of the query must appear in the item's title or
// description (case and accents ignored, so "anil" finds "Anıl"), or name the
// item itself ("#20", "20", "PYR-20").

/** Lower case without accents; Turkish dotless/dotted i fold to a plain i. */
export function foldText(s: string): string {
	return s
		.replace(/[ıİI]/g, 'i')
		.normalize('NFKD')
		.replace(/\p{M}/gu, '')
		.toLowerCase();
}

type Searchable = { title: string; description?: string | null; number: number };

export function matchesSearch(task: Searchable, query: string, projectKey = ''): boolean {
	const words = foldText(query).split(/\s+/).filter(Boolean);
	if (words.length === 0) return true;
	const text = foldText(`${task.title}\n${task.description ?? ''}`);
	const key = foldText(projectKey);
	return words.every((w) => {
		if (text.includes(w)) return true;
		const ref = /^#?(\d+)$/.exec(w) ?? (key ? new RegExp(`^${key.replace(/[^a-z0-9]/g, '\\$&')}-(\\d+)$`).exec(w) : null);
		return !!ref && Number(ref[1]) === task.number;
	});
}
