import { DOC_GROUPS, DOCS, type Doc, type DocPic, type DocSection } from '../docs';
import { rich } from '../rich';
import { href } from '../routes';
import { Shot } from './shared';

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inGroup = (g: string) => DOCS.filter(d => d.group === g);

function DocMenu({ current }: { current?: string }) {
  return (
    <ul className="doc-groups">
      {DOC_GROUPS.map(g => (
        <li key={g.name}>
          <span className="doc-group-name">{g.name}</span>
          <ul>
            {inGroup(g.name).map(d => (
              <li key={d.slug}>
                <a href={href(`doc:${d.slug}`)} aria-current={d.slug === current ? 'page' : undefined}>
                  {d.name}
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function Pic({ p }: { p: DocPic }) {
  const src = `${import.meta.env.BASE_URL}img/docs/${p.file}.webp`;
  return (
    <a className="doc-pic" href={src}>
      <img src={src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
    </a>
  );
}

function Section({ s }: { s: DocSection }) {
  return (
    <section id={slug(s.h)}>
      <h2>{s.h}</h2>
      {s.text?.map(t => <p key={t}>{rich(t)}</p>)}
      {s.steps ? (
        <ol className="doc-steps">
          {s.steps.map((t, i) => (
            <li key={t}>
              {rich(t)}
              {s.pics?.filter(p => p.step === i + 1).map(p => <Pic key={p.file} p={p} />)}
            </li>
          ))}
        </ol>
      ) : null}
      {s.list ? (
        <ul className="prose-list">
          {s.list.map(t => (
            <li key={t}>{rich(t)}</li>
          ))}
        </ul>
      ) : null}
      {s.table ? (
        <table className="doc-table">
          <thead>
            <tr>
              <th scope="col">{s.table.head[0]}</th>
              <th scope="col">{s.table.head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {s.table.rows.map(([a, b]) => (
              <tr key={a}>
                <th scope="row">{rich(a)}</th>
                <td>{rich(b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {s.code ? (
        <pre tabIndex={0}>
          <code>{s.code}</code>
        </pre>
      ) : null}
      {s.after?.map(t => <p key={t}>{rich(t)}</p>)}
      {s.pics?.filter(p => !p.step).map(p => <Pic key={p.file} p={p} />)}
      {s.note ? (
        <p className="doc-note">
          <strong>Good to know:</strong> {rich(s.note)}
        </p>
      ) : null}
      {s.shot ? <Shot file={s.shot} /> : null}
    </section>
  );
}

export function DocsHome() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li>
                <a href={href('home')}>Home</a>
              </li>
              <li>
                <span aria-current="page">Docs</span>
              </li>
            </ol>
          </nav>
          <h1>How to use Ferrum</h1>
          <p className="lead">
            Short, step-by-step guides for every feature, in plain words. New here? Start with{' '}
            <a href={href('doc:install')}>Install and first start</a>.
          </p>
        </div>
      </div>
      <div className="wrap doc-index">
        {DOC_GROUPS.map(g => (
          <section key={g.name} aria-labelledby={slug(g.name)}>
            <h2 id={slug(g.name)}>{g.name}</h2>
            <p>{g.about}</p>
            <ul className="doc-cards">
              {inGroup(g.name).map(d => (
                <li key={d.slug}>
                  <a href={href(`doc:${d.slug}`)}>
                    <strong>{d.name}</strong>
                    <span>{d.lead.split('. ')[0].replace(/\.$/, '')}.</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

export function DocPage({ doc }: { doc: Doc }) {
  const i = DOCS.indexOf(doc);
  const prev = DOCS[i - 1];
  const next = DOCS[i + 1];
  return (
    <div className="wrap doc-layout">
      <nav className="doc-side" aria-label="Docs">
        <DocMenu current={doc.slug} />
      </nav>
      <article className="doc-body">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li>
              <a href={href('home')}>Home</a>
            </li>
            <li>
              <a href={href('docs')}>Docs</a>
            </li>
            <li>
              <span aria-current="page">{doc.name}</span>
            </li>
          </ol>
        </nav>
        <details className="doc-all">
          <summary>All guides</summary>
          <DocMenu current={doc.slug} />
        </details>
        <h1>{doc.h1}</h1>
        <p className="lead">{doc.lead}</p>
        {doc.sections.length > 3 ? (
          <nav className="doc-toc" aria-label="On this page">
            <strong>On this page</strong>
            <ul>
              {doc.sections.map(s => (
                <li key={s.h}>
                  <a href={`#${slug(s.h)}`}>{s.h}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        {doc.sections.map(s => (
          <Section key={s.h} s={s} />
        ))}
        <nav className="doc-pager" aria-label="Previous and next guide">
          {prev ? (
            <a href={href(`doc:${prev.slug}`)}>
              <span>Previous</span>
              {prev.name}
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="doc-next" href={href(`doc:${next.slug}`)}>
              <span>Next</span>
              {next.name}
            </a>
          ) : null}
        </nav>
      </article>
    </div>
  );
}
