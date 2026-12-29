import { Fragment } from "react";
import cv from "./data/cv.json";
import site from "./data/site.json";
import { Bullets, Chapter, Link, Rich, Section, Sub } from "./components";

export const CHAPTERS = [
  { id: "research", title: "Research", gist: "How an agent can prove its answer" },
  { id: "publications", title: "Publications", gist: "Five papers, 2018 to 2026" },
  { id: "systems", title: "Systems", gist: "The product I am building" },
  { id: "practice", title: "Experience", gist: "Fintech, consulting and the lab" },
  { id: "record", title: "Teaching and record", gist: "Students, awards and degrees" },
  { id: "appendix", title: "Appendix", gist: "What came before" },
];

const chapter = (i) => ({ id: CHAPTERS[i].id, number: i + 1, title: CHAPTERS[i].title, lede: CHAPTERS[i].gist });
const project = (name) => cv.projects.find((p) => p.name === name);
const job = (org) => cv.experience.find((j) => j.org.startsWith(org));
const span = (j) => `${j.from} to ${j.to.toLowerCase() === "present" ? "today" : j.to}`;

export function Research() {
  const kg = project("KGNode");
  return (
    <Chapter {...chapter(0)}>
      <Section number="1.1" title="KGNode" gist="Answers that come with their evidence path" open>
        <Sub number="1.1.1" title="The idea">
          <p>A language model sounds sure whether or not it knows. KGNode ties an answer to paths in a knowledge graph, so a reader can check it.</p>
          <Rich as="p" html={kg.bullets[0].text} />
        </Sub>
        <Sub number="1.1.2" title="The result" source={{ label: "Watch recorded runs", url: site.kgnode.replay, text: "kgnode.web.app/replay" }}>
          <Rich as="p" html={kg.bullets[1].text} />
        </Sub>
      </Section>
      <Section number="1.2" title="The four datasets" gist="Where KGNode was tested">
        <Sub number="1.2.1" title="Questions and graphs">
          <table>
            <thead><tr><th>Questions</th><th>Graph</th><th>Kind</th></tr></thead>
            <tbody>{site.datasets.map(([q, g, k]) => <tr key={q}><td>{q}</td><td>{g}</td><td>{k}</td></tr>)}</tbody>
          </table>
        </Sub>
      </Section>
      <Section number="1.3" title="Multi-agent orchestration" gist="Decisions that can be explained">
        <Sub number="1.3.1" title="The question">
          <p>How can several agents work under constraints and still explain each decision? I study this on NHR GPU clusters.</p>
        </Sub>
      </Section>
    </Chapter>
  );
}

export function Publications() {
  return (
    <Chapter {...chapter(1)}>
      <ol className="papers">
        {cv.publications.map((p) => (
          <li key={p.title}>
            <span className="num">{p.date}</span>
            <div>
              <h3>{p.url ? <Link url={p.url}>{p.title}</Link> : p.title}</h3>
              {p.authors && (
                <p>{p.authors.map((a, i) => (
                  <Fragment key={a}>{i > 0 && ", "}{a.endsWith("Mohimenul Joaa") ? <strong>{a}</strong> : a}</Fragment>
                ))}</p>
              )}
              <p className="muted">{p.venue}</p>
            </div>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}

export function Systems() {
  const ops = project("Opsfly");
  return (
    <Chapter {...chapter(2)}>
      <Section number="3.1" title="Opsfly" gist={ops.tagline} open>
        <Sub number="3.1.1" title="What it does" source={{ label: "See the product", url: ops.url, text: "opsfly.net" }}>
          <p>{ops.bullets[0].text}</p>
        </Sub>
        <Sub number="3.1.2" title="Keeping the owner in control">
          <p>{ops.bullets[1].text}</p>
          <p className="muted">{ops.subtitle}</p>
        </Sub>
        <Sub number="3.1.3" title="The pilot">
          <p>Opsfly is in its pilot phase, serving 5 customers in production. We fix their problems as they come up.</p>
          <p>Want to bring your shop on board? <a href={`mailto:${site.email}?subject=Opsfly onboarding`}>Send me a mail</a> and I will be more than happy to help.</p>
        </Sub>
      </Section>
    </Chapter>
  );
}

export function Practice() {
  const roles = [
    ["4.1", "TU Dresden", "TU Dresden, ScaDS.AI"],
    ["4.2", "Code Intel", "Code Intel"],
    ["4.3", "bKash", "bKash"],
    ["4.4", "Earlier", "Earlier roles"],
  ];
  return (
    <Chapter {...chapter(3)}>
      {roles.map(([number, key, title]) => {
        const j = job(key);
        return (
          <Section number={number} title={title} gist={`${j.role}, ${span(j)}`} key={key}>
            <Sub number={`${number}.1`} title="What I did" source={j.url && { label: "The organisation", url: j.url, text: new URL(j.url).hostname.replace("www.", "") }}>
              <Bullets items={j.bullets} />
            </Sub>
          </Section>
        );
      })}
    </Chapter>
  );
}

export function Record() {
  return (
    <Chapter {...chapter(4)}>
      <Section number="5.1" title="Teaching and supervision" gist="8 M.Sc. students at TU Dresden">
        <ul>{site.teaching.map((t) => <li key={t}>{t}</li>)}</ul>
      </Section>
      <Section number="5.2" title="Awards and competitions" gist="A fellowship and a hackathon">
        <ul>{cv.awards.map((a) => <li key={a.text}><Rich html={a.text} />, {a.date}</li>)}</ul>
      </Section>
      <Section number="5.3" title="Education" gist="Computer science, after biomedical engineering">
        <ul className="shelf">
          {cv.education.map((e) => (
            <li key={e.degree}><strong>{e.degree}</strong> {e.field}, {e.institution}<p className="muted">{e.dates}, {e.note}</p></li>
          ))}
        </ul>
      </Section>
    </Chapter>
  );
}

export function Appendix() {
  return (
    <Chapter {...chapter(5)}>
      <Section number="6.1" title="Earlier projects" gist={`${site.more.length} builds, from keyboards to databases`}>
        <ul className="shelf">
          {site.more.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              <p>{p.text}</p>
              <p className="row">{p.links.map((l) => <Link key={l.url} url={l.url}>{l.label}</Link>)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </Chapter>
  );
}
