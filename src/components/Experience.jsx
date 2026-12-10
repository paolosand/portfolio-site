import { useState } from 'react';
import portfolioData from '../data/portfolio.json';
import './Experience.css';

function Highlights({ id, highlights, bullets }) {
  const [open, setOpen] = useState(() => new Set());
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <ul className="tl-bullets tl-highlights">
      {highlights.map((h, i) => {
        const isOpen = open.has(i);
        const panelId = `${id}-detail-${i}`;
        return (
          <li key={i} className={isOpen ? 'is-open' : undefined}>
            <button
              type="button"
              className="tl-hl"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(i)}
            >
              <span className="tl-hl-text">{h}</span>
              <span className="tl-hl-more" aria-hidden="true">{isOpen ? 'less −' : 'more +'}</span>
            </button>
            {isOpen && (
              <p className="tl-detail" id={panelId}>{bullets[i]}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Experience() {
  const { experience, education } = portfolioData;

  return (
    <>
      <section id="experience">
        <div className="section-head">
          <h2 className="title">work <span className="accent">history</span></h2>
        </div>
        <div className="timeline">
          {experience.map((e) => (
            <div className="tl-item" key={e.company}>
              <div className="tl-head">
                <h3>
                  {e.role} <span style={{color:'var(--ink-mute)'}}>@</span>{' '}
                  <span className="where">{e.company}</span>
                </h3>
                <span className="when">{e.dates}</span>
              </div>
              {e.highlights ? (
                <Highlights
                  id={e.company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                  highlights={e.highlights}
                  bullets={e.bullets}
                />
              ) : (
                <ul className="tl-bullets">
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="education" style={{marginTop: 0}}>
        <div className="section-head" style={{margin: '48px 0 24px'}}>
          <h2 className="title">education<span className="accent">.</span></h2>
        </div>
        <div className="timeline">
          {education.map((e) => (
            <div className="tl-item edu" key={e.school}>
              <div className="tl-head">
                <h3>
                  {e.degree} <span style={{color:'var(--ink-mute)'}}>@</span>{' '}
                  <span className="where">{e.school}</span>
                </h3>
                <span className="when">{e.dates}{e.gpa ? ` · ${e.gpa}` : ''}</span>
              </div>
              <ul className="tl-bullets">
                {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
