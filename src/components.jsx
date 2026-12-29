export const Link = ({ url, children, className }) => (
  <a className={className} href={url} target="_blank" rel="noreferrer">{children}</a>
);

/** Trusted, repo-owned strings that carry <strong>/<em> markup. */
export const Rich = ({ as: Tag = "span", html }) => <Tag dangerouslySetInnerHTML={{ __html: html }} />;

export const Bullets = ({ items }) => (
  <ul>{items.map((b) => <Rich as="li" key={b.text} html={b.text} />)}</ul>
);

export const Chapter = ({ id, number, title, lede, children }) => (
  <section className="chapter container" id={id} data-title={`${number}. ${title}`}>
    <header>
      <span>{number}</span>
      <h2>{title}</h2>
      <p>{lede}</p>
    </header>
    {children}
  </section>
);

/** One unfolding section: number, title and a one-line gist stay visible. */
export const Section = ({ number, title, gist, open, children }) => (
  <details className="section" id={`s${number.replace(".", "-")}`} open={open}>
    <summary>
      <span className="num">{number}</span>
      <span><h3>{title}</h3><span className="gist">{gist}</span></span>
      <span className="toggle" aria-hidden="true" />
    </summary>
    <div className="body">{children}</div>
  </details>
);

/** A subsection with an optional margin note pointing at its evidence. */
export const Sub = ({ number, title, source, children }) => (
  <div className="sub">
    <h4>{number} {title}</h4>
    <div>{children}</div>
    {source && (
      <aside className="note">
        {source.label}
        <Link url={source.url}>{source.text}</Link>
      </aside>
    )}
  </div>
);
