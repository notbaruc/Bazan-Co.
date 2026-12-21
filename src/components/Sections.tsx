import { useState } from 'react';
import { useSectionMotion } from './useSectionMotion';
import { useTranslation } from 'react-i18next';
import { SystemPlate } from './SystemPlate';
import { trackEvent } from '../utils/analytics';

interface PayrollDiagram {
  title: string;
  caption: string;
  rows: Row[];
}

type Project = {
  title: string;
  id: string;
  category: string;
  cta?: string;
  url: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
} & ({ diagram: PayrollDiagram } | { image: string; imageAlt: string });

function PayrollSheet({ diagram }: { diagram: PayrollDiagram }) {
  return (
    <figure className="payroll-sheet">
      <header>{diagram.title}</header>
      <dl>
        {diagram.rows.map(([condition, action]) => (
          <div key={condition}>
            <dt>{condition}</dt>
            <dd>{action}</dd>
          </div>
        ))}
      </dl>
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}

function PayrollLaunch({ contact, onContact }: { contact: string; onContact: () => void }) {
  const { t } = useTranslation();
  const [Demo, setDemo] = useState<typeof import('./PayrollDemo').PayrollDemo>();
  const [status, setStatus] = useState<'open' | 'loading' | 'retry'>('open');

  async function launch() {
    if (status === 'loading') return;
    setStatus('loading');
    try {
      const { PayrollDemo } = await import('./PayrollDemo');
      setDemo(() => PayrollDemo);
      setStatus('open');
    } catch {
      setStatus('retry');
    }
  }

  return (
    <>
      <button
        className="pay-launch"
        aria-haspopup="dialog"
        aria-disabled={status === 'loading'}
        onClick={launch}
      >
        <span aria-hidden="true">▷</span>{' '}
        <span aria-live="polite">{t('portfolio.demo.' + status)}</span>
      </button>
      {Demo && <Demo close={() => setDemo(undefined)} contact={contact} onContact={onContact} />}
    </>
  );
}

function ServiceFlow({ labels }: { labels: string[] }) {
  return (
    <figure className="service-flow" data-reveal>
      <svg viewBox="0 0 360 112" aria-hidden="true">
        <defs>
          <linearGradient id="flow-metal" x2=".55" y2="1">
            <stop stopColor="#f5f1e9" />
            <stop offset=".5" stopColor="#dad5cb" />
            <stop offset="1" stopColor="#bcb5aa" />
          </linearGradient>
          <linearGradient id="flow-copper" x2=".6" y2="1">
            <stop stopColor="#ffb795" />
            <stop offset=".55" stopColor="#ff5024" />
            <stop offset="1" stopColor="#bd3510" />
          </linearGradient>
        </defs>
        <g stroke="#aa8465" fill="none" strokeWidth="1.5">
          <path d="M81 54h54l15-8h61l14 8h52" />
          <path d="M81 62h54l15 8h61l14-8h52" />
        </g>
        {[62, 180, 298].map((x, i) => (
          <g key={x} transform={`translate(${x} 55)`}>
            <g transform="matrix(.94 .32 -.66 .66 0 0)">
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                rx="12"
                transform="translate(4 5)"
                fill={i === 1 ? '#aa3110' : '#9a968e'}
              />
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                rx="12"
                fill={i === 1 ? 'url(#flow-copper)' : 'url(#flow-metal)'}
                stroke="#fff4df"
              />
              <g stroke="#493e34" strokeWidth="2" fill="none" strokeLinecap="round">
                {i === 0 ? (
                  <>
                    <rect x="-16" y="-17" width="32" height="34" rx="4" />
                    <path d="M-10-8h20M-10 0h20M-10 8h12" />
                  </>
                ) : i === 1 ? (
                  <>
                    <rect x="-12" y="-12" width="24" height="24" rx="4" />
                    <path d="M-5-20v8m10-8v8m-10 24v8m10-8v8m7-26h8m-8 12h8m-40-12h8m-8 12h8" />
                  </>
                ) : (
                  <>
                    <path d="M-17 14h34" />
                    <path d="M-12 8v-9m11 9v-16m11 16v-25" strokeWidth="5" />
                  </>
                )}
              </g>
            </g>
          </g>
        ))}
      </svg>
      <figcaption>
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </figcaption>
    </figure>
  );
}

type Row = [string, string];
export function Sections() {
  useSectionMotion();
  const { t } = useTranslation();
  const rows = (key: string) => t('studio.' + key, { returnObjects: true }) as Row[];
  const labels = t('studio.layers', { returnObjects: true }) as string[];
  const projects = t('portfolio.projects', { returnObjects: true }) as Project[];
  return (
    <>
      <section id="hero" className="studio-hero">
        <div className="studio-body wrap">
          <div className="hero-copy">
            <p className="kicker">
              <i />
              Software Engineering &amp; Consulting
            </p>
            <h1>
              {t('studio.heroLead')} <em>{t('studio.heroAccent')}</em>
            </h1>
            <p className="intro">{t('studio.intro')}</p>
            <div className="actions">
              <a className="primary" href="#contacto">
                {t('studio.cta')} <span>↗</span>
              </a>
              <a className="secondary" href="#problema">
                {t('studio.explore')} ↓
              </a>
            </div>
          </div>
          <div className="drawing">
            <SystemPlate labels={labels} />
          </div>
        </div>
      </section>
      <div className="location">
        <div className="wrap">
          <span>{t('studio.practice')}</span>
          <span>{t('studio.remote')} &nbsp; ↗</span>
        </div>
      </div>
      <section className="paper chapter" id="servicios">
        <div className="wrap split">
          <div>
            <p className="kicker">
              <i />
              {t('nav.items.servicios')}
            </p>
            <h2>
              {t('studio.servicesHeading')} <span>{t('studio.servicesHeadingHighlight')}</span>
            </h2>
            <ServiceFlow labels={t('studio.flow', { returnObjects: true }) as string[]} />
          </div>
          <div className="service-list">
            {rows('services').map(([name, desc], i) => (
              <details className="service" data-reveal key={name} open={i === 0}>
                <summary>
                  {name}
                  <span aria-hidden="true" />
                </summary>
                <p>{desc}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap chapter split" id="problema">
        <div>
          <p className="kicker">
            <i />
            {t('nav.items.problema')}
          </p>
          <h2>
            {t('studio.solHeading')} <span>{t('studio.solHeadingHighlight')}</span>
          </h2>
        </div>
        <div className="solutions">
          {rows('solutions').map(([name, desc]) => (
            <article data-reveal key={name}>
              <h3>{name}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="casebook chapter" id="portafolio">
        <div className="wrap">
          <p className="kicker">
            <i />
            {t('nav.items.portafolio')}
          </p>
          <h2 className="casebook-title">
            {t('studio.work')} <span>{t('studio.workHighlight')}</span>
          </h2>
          {projects.map((p) => {
            const track = () => trackEvent('project_click', { project: p.id });
            return (
              <article className="case" data-reveal key={p.id}>
                <div className="case-img">
                  {'diagram' in p ? (
                    <PayrollSheet diagram={p.diagram} />
                  ) : (
                    <img
                      src={p.image}
                      srcSet={
                        p.image.replace('.webp', '-480w.webp') + ' 480w, ' + p.image + ' 800w'
                      }
                      sizes="(max-width:700px) 90vw, 36vw"
                      alt={p.imageAlt}
                      width="800"
                      height="500"
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="case-copy">
                  <p className="kicker">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p>{p.outcome}</p>
                  <details className="case-notes">
                    <summary>{t('studio.caseDetails')}</summary>
                    <dl>
                      <dt>{t('portfolio.labels.problem')}</dt>
                      <dd>{p.problem}</dd>
                      <dt>{t('portfolio.labels.solution')}</dt>
                      <dd>{p.solution}</dd>
                      <dt>{t('portfolio.labels.stack')}</dt>
                      <dd>{p.stack.join(' · ')}</dd>
                    </dl>
                  </details>
                  <div className="case-actions">
                    <a className="secondary" href={p.url} onClick={track}>
                      {p.cta ?? t('portfolio.labels.visitSite')}{' '}
                      <span aria-hidden="true">{p.url.startsWith('#') ? '↓' : '↗'}</span>
                    </a>
                    {'diagram' in p && p.cta && <PayrollLaunch contact={p.cta} onContact={track} />}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="wrap split chapter" id="proceso">
        <div>
          <p className="kicker">
            <i />
            {t('nav.items.proceso')}
          </p>
          <h2>
            {t('studio.method')} <span>{t('studio.methodHighlight')}</span>
          </h2>
          <p className="intro">{t('studio.about')}</p>
        </div>
        <ol className="steps">
          {rows('steps').map(([name, desc], i) => (
            <li data-reveal key={name}>
              <small>0{i + 1}</small>
              <div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
