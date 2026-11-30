import { describe, expect, it } from 'vitest';
import { matchesSearch } from './taskSearch';

const t = (title: string, description: string | null = null, number = 7) => ({ title, description, number });

describe('matchesSearch', () => {
	it('matches everything when the query is empty or blank', () => {
		expect(matchesSearch(t('Login page'), '')).toBe(true);
		expect(matchesSearch(t('Login page'), '   ')).toBe(true);
	});

	it('finds words in the title, ignoring case', () => {
		expect(matchesSearch(t('Fix Login page'), 'login')).toBe(true);
		expect(matchesSearch(t('Fix Login page'), 'signup')).toBe(false);
	});

	it('finds words in the description', () => {
		expect(matchesSearch(t('Retest', 'endpoint expects form params (language)'), 'language')).toBe(true);
	});

	it('needs every word, each in the title or the description', () => {
		const item = t('Resolve Jackson deviation', 'Align the BOM to 2.19.x');
		expect(matchesSearch(item, 'jackson bom')).toBe(true);
		expect(matchesSearch(item, 'jackson gradle')).toBe(false);
	});

	it('ignores Turkish and other accents both ways', () => {
		expect(matchesSearch(t('Collect Anıl and Faruk reports'), 'anil')).toBe(true);
		expect(matchesSearch(t('Rapor toplama'), 'RAPOR TOPLAMA')).toBe(true);
		expect(matchesSearch(t('Giriş sayfası'), 'giris sayfasi')).toBe(true);
		expect(matchesSearch(t('Istanbul office'), 'İstanbul')).toBe(true);
	});

	it('finds an item by its number or key', () => {
		expect(matchesSearch(t('Anything', null, 20), '#20')).toBe(true);
		expect(matchesSearch(t('Anything', null, 20), 'LGHT-20', 'LGHT')).toBe(true);
		expect(matchesSearch(t('Anything', null, 20), 'lght-2', 'LGHT')).toBe(false);
	});
});
