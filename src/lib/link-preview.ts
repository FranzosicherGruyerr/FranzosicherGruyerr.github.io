import type { Lang } from '../data/site';

export interface ExternalCardInput {
  url: string;
  label?: { fr: string; en: string };
  summary?: { fr: string; en: string };
  fetchMetadata?: boolean;
}

export interface ResolvedExternalCard {
  url: string;
  domain: string;
  title: string;
  summary: string;
}

const metaCache = new Map<string, { title?: string; description?: string }>();

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMeta(html: string, key: string): string | undefined {
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, 'i'),
  ];
  for (const re of patterns) {
    const match = html.match(re);
    if (match?.[1]) return decodeEntities(match[1]);
  }
  return undefined;
}

async function fetchOpenGraph(url: string): Promise<{ title?: string; description?: string }> {
  if (metaCache.has(url)) return metaCache.get(url)!;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioBuild/1.0)',
        Accept: 'text/html',
      },
    });
    if (!res.ok) {
      metaCache.set(url, {});
      return {};
    }
    const html = (await res.text()).slice(0, 60000);
    const title =
      extractMeta(html, 'og:title') ||
      html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim();
    const description =
      extractMeta(html, 'og:description') || extractMeta(html, 'description');

    const parsed = {
      title: title ? decodeEntities(title) : undefined,
      description: description ? decodeEntities(description) : undefined,
    };
    metaCache.set(url, parsed);
    return parsed;
  } catch {
    metaCache.set(url, {});
    return {};
  } finally {
    clearTimeout(timer);
  }
}

export async function resolveExternalCard(
  input: ExternalCardInput,
  lang: Lang
): Promise<ResolvedExternalCard> {
  let domain = input.url;
  try {
    domain = new URL(input.url).hostname.replace(/^www\./, '');
  } catch {
    // Garde l'URL brute si invalide
  }

  let fetched: { title?: string; description?: string } = {};
  if (input.fetchMetadata !== false && (!input.label || !input.summary)) {
    fetched = await fetchOpenGraph(input.url);
  }

  const title = input.label?.[lang] || fetched.title || domain;
  const summary = input.summary?.[lang] || fetched.description || '';

  return {
    url: input.url,
    domain,
    title,
    summary,
  };
}
