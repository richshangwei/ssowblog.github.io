import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import site from '../data/site.json';

export async function GET(context) {
  const articles = (await getCollection('articles', (a) => !a.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return rss({
    title: `${site.name} ${site.fullName}`,
    description: site.intro,
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      pubDate: a.data.date,
      description: a.data.summary,
      link: `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}articles/${a.id}/`,
    })),
  });
}
