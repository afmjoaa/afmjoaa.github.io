import site from "./data/site.json";
import { CHAPTERS } from "./chapters";
import { Link } from "./components";

export const RunningHead = ({ where, progress }) => (
  <nav className="bar">
    <div className="container">
      <a href="#top">A F M Mohimenul Joaa</a>
      <span className="where">{where}</span>
      <a href="#contents">Contents</a>
    </div>
    <progress max="1" value={progress} aria-label="Reading progress" />
  </nav>
);

export const Cover = () => (
  <header className="cover" id="top">
    <div className="container">
      <div className="title">
        <h1>{site.title}</h1>
        <p className="lede">{site.lede}</p>
        <div className="actions">
          <a className="btn" href="#contents">Read the contents</a>
          {site.cvs.map((c) => <Link key={c.file} url={c.file} className="download">{c.label}</Link>)}
        </div>
      </div>
      <figure>
        <img src="photo.jpg" alt={site.name} width="560" height="560" />
        <figcaption><strong>{site.name}</strong>{site.role}, TU Dresden</figcaption>
        <div className="proofs">
          <p className="proof"><strong>Co-founder of Opsfly</strong>Your AI business manager<Link url={site.opsfly}>opsfly.net</Link></p>
          <p className="proof"><strong>KGNode</strong>See it answer a question<Link url={site.kgnode.replay}>kgnode.web.app/replay</Link></p>
        </div>
      </figure>
    </div>
  </header>
);

export const Contents = ({ allOpen, onToggleAll }) => (
  <section className="contents container" id="contents">
    <h2>Contents</h2>
    <ol>
      {CHAPTERS.map((c, i) => (
        <li key={c.id}>
          <a href={`#${c.id}`}><b>{i + 1}</b><span><b>{c.title}</b><span className="gist">{c.gist}</span></span></a>
        </li>
      ))}
    </ol>
    <button type="button" className="btn" onClick={onToggleAll}>{allOpen ? "Close all sections" : "Open every section"}</button>
  </section>
);

const Mail = ({ to }) => <a href={`mailto:${to}`}>{to.split("@")[0]}<wbr /><span className="nw">@{to.split("@")[1]}</span></a>;

export const Colophon = () => (
  <footer id="contact">
    <div className="container">
      <div className="back">
        <div>
          <h2>Write to me.</h2>
          <p>About research, a role, or bringing your shop onto Opsfly.</p>
        </div>
        <dl>
          <div><dt>University</dt><dd><Mail to={site.officialEmail} /></dd></div>
          <div><dt>Personal</dt><dd><Mail to={site.email} /></dd></div>
          <div><dt>Elsewhere</dt><dd className="inline-links">{site.links.map((l) => <Link key={l.url} url={l.url}>{l.label}</Link>)}</dd></div>
        </dl>
      </div>
      <p className="imprint"><span>© {new Date().getFullYear()} {site.name}</span><a href="#top">Back to top</a></p>
    </div>
  </footer>
);
