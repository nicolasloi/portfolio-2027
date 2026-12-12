import type { APIRoute } from 'astro';
import { content, site } from '../content';

// /llms.txt: a plain-text summary of the site for AI assistants and answer engines.
// Built from content.ts, so it always matches what the pages say.
export const GET: APIRoute = () => {
  const t = content.en;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${t.description}`,
    '',
    ...t.about.paragraphs.flatMap((p) => [p, '']),
    '## Services',
    '',
    ...t.about.services.items.map((item) => `- ${item}`),
    '',
    '## Selected work',
    '',
    ...t.work.items.map((p) => `- [${p.name}](${p.url}): ${p.text} Stack: ${p.stack.replaceAll(' · ', ', ')}. Context: ${p.context}.`),
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    `- Location: ${t.hero.place}`,
    '- Languages: French, English',
    '',
    '## Pages',
    '',
    `- [Home, in French](${site.url}${content.fr.path})`,
    `- [Home, in English](${site.url}${content.en.path})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
