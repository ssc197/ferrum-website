import { Fragment, type ReactNode } from 'react';
import { LINKS } from './content';
import { ROUTES, href } from './routes';

// `issue`, a guide's slug or a page's id. An unknown one fails the build.
function target(to: string): string {
  if (to === 'issue') return LINKS.newIssue;
  const r = ROUTES.find(x => x.id === `doc:${to}`) ?? ROUTES.find(x => x.id === to);
  if (!r) throw new Error(`unknown link target: ${to}`);
  return href(r.id);
}

// Renders `code`, **bold** and [label](page) inside a plain string.
export function rich(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([a-zA-Z-]+\))/g);
  return parts.map((p, i) => {
    if (p.startsWith('`') && p.endsWith('`') && p.length > 1) return <code key={i}>{p.slice(1, -1)}</code>;
    if (p.startsWith('**') && p.endsWith('**') && p.length > 3) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\(([a-zA-Z-]+)\)$/.exec(p);
    if (link)
      return (
        <a key={i} href={target(link[2])}>
          {link[1]}
        </a>
      );
    return <Fragment key={i}>{p}</Fragment>;
  });
}
