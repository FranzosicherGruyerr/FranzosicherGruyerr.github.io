import { getCollection } from 'astro:content';
import { siteConfig, type Lang } from '../data/site';

export interface ProjectImage {
  src: string;
  alt_fr?: string;
  alt_en?: string;
}

export interface GithubMeta {
  repoName: string;
  fullName: string;
  stars: number;
  forks: number;
  license?: string;
  topics: string[];
  updatedAt: string;
  createdAt: string;
  languageBreakdown: Array<{ name: string; percent: number }>;
}

export interface UnifiedProject {
  slug: string;
  source: 'yaml' | 'github';
  order: number;
  date: { fr: string; en: string };
  title: { fr: string; en: string };
  context: { fr: string; en: string };
  summary: { fr: string; en: string };
  description: { fr: string; en: string };
  languages: string[];
  technologies: string[];
  images: ProjectImage[];
  links: {
    github?: string;
    demo?: string;
  };
  githubMeta?: GithubMeta;
}

function normalizeImages(
  raw: Array<string | { src: string; alt_fr?: string; alt_en?: string }>
): ProjectImage[] {
  return raw.map((item) => (typeof item === 'string' ? { src: item } : item));
}

function formatYearMonth(isoDate: string, lang: Lang): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(d);
}

function prettifyRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// Cache en mémoire pendant la durée d'un build Astro (évite les appels multiples entre FR et EN)
let cachedGithubProjects: UnifiedProject[] | null = null;

async function fetchGithubPortfolioProjects(): Promise<UnifiedProject[]> {
  if (cachedGithubProjects !== null) return cachedGithubProjects;

  const username = siteConfig.githubUsername?.trim();
  const topic = (siteConfig.githubPortfolioTopic || 'portfolio').toLowerCase();
  if (!username) {
    cachedGithubProjects = [];
    return [];
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'astro-portfolio-build',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      { headers }
    );

    if (!res.ok) {
      cachedGithubProjects = [];
      return [];
    }

    const repos = await res.json();
    if (!Array.isArray(repos)) {
      cachedGithubProjects = [];
      return [];
    }

    const matching = repos.filter(
      (repo: any) =>
        !repo.fork &&
        !repo.private &&
        Array.isArray(repo.topics) &&
        repo.topics.map((t: string) => t.toLowerCase()).includes(topic)
    );

    const results: UnifiedProject[] = await Promise.all(
      matching.map(async (repo: any, idx: number) => {
        let languageBreakdown: Array<{ name: string; percent: number }> = [];
        try {
          const langRes = await fetch(repo.languages_url, { headers });
          if (langRes.ok) {
            const langObj: Record<string, number> = await langRes.json();
            const total = Object.values(langObj).reduce((acc, v) => acc + v, 0);
            if (total > 0) {
              languageBreakdown = Object.entries(langObj)
                .sort((a, b) => b[1] - a[1])
                .map(([name, bytes]) => ({
                  name,
                  percent: Math.max(1, Math.round((bytes / total) * 100)),
                }));
            }
          }
        } catch {
          // Ignore les erreurs individuelles de /languages
        }

        const languages =
          languageBreakdown.length > 0
            ? languageBreakdown.map((l) => l.name)
            : repo.language
              ? [repo.language]
              : [];

        const topics = (repo.topics as string[]).filter(
          (t) => t.toLowerCase() !== topic
        );

        const title = prettifyRepoName(repo.name);
        const rawDesc = (repo.description || '').trim();
        const demoUrl =
          repo.homepage && /^https?:\/\//.test(repo.homepage)
            ? repo.homepage
            : undefined;

        return {
          slug: `gh-${repo.name.toLowerCase().replace(/[^a-z0-9-_]/g, '-')}`,
          source: 'github',
          order: 100 + idx,
          date: {
            fr: formatYearMonth(repo.updated_at, 'fr'),
            en: formatYearMonth(repo.updated_at, 'en'),
          },
          title: { fr: title, en: title },
          context: { fr: 'GitHub', en: 'GitHub' },
          summary: {
            fr: rawDesc || `Dépôt GitHub ${repo.name} intégré automatiquement.`,
            en: rawDesc || `GitHub repository ${repo.name} synced automatically.`,
          },
          description: {
            fr:
              rawDesc ||
              `Projet synchronisé automatiquement depuis le dépôt GitHub ${repo.full_name}.`,
            en:
              rawDesc ||
              `Project automatically synced from the GitHub repository ${repo.full_name}.`,
          },
          languages,
          technologies: topics,
          images: [],
          links: {
            github: repo.html_url,
            demo: demoUrl,
          },
          githubMeta: {
            repoName: repo.name,
            fullName: repo.full_name,
            stars: repo.stargazers_count ?? 0,
            forks: repo.forks_count ?? 0,
            license: repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'
              ? repo.license.spdx_id
              : undefined,
            topics,
            updatedAt: repo.updated_at,
            createdAt: repo.created_at,
            languageBreakdown,
          },
        };
      })
    );

    cachedGithubProjects = results;
    return results;
  } catch {
    // Hors-ligne ou erreur réseau : ne bloque jamais le build local
    cachedGithubProjects = [];
    return [];
  }
}

export async function getAllProjects(): Promise<UnifiedProject[]> {
  const yamlEntries = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const yamlProjects: UnifiedProject[] = yamlEntries.map((entry) => ({
    slug: entry.id,
    source: 'yaml',
    order: entry.data.order,
    date: entry.data.date,
    title: entry.data.title,
    context: entry.data.context,
    summary: entry.data.summary,
    description: entry.data.description,
    languages: entry.data.languages,
    technologies: entry.data.technologies,
    images: normalizeImages(entry.data.images),
    links: {
      github: entry.data.links?.github,
      demo: entry.data.links?.demo,
    },
  }));

  const existingGithubUrls = new Set(
    yamlProjects
      .map((p) => p.links.github?.replace(/\/+$/, '').toLowerCase())
      .filter(Boolean)
  );

  const githubProjects = (await fetchGithubPortfolioProjects()).filter(
    (p) => !existingGithubUrls.has((p.links.github || '').replace(/\/+$/, '').toLowerCase())
  );

  return [...yamlProjects, ...githubProjects].sort((a, b) => a.order - b.order);
}
