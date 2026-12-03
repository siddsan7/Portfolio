import ArrowLink from './ArrowLink.jsx'
import { GitHubLink, HuggingFaceLink } from './BrandLinks.jsx'

function SourceLink({ project, source }) {
  return (
    <ArrowLink href={`${project.repo}/blob/${project.caseStudy.revision}/${source[1]}`}>
      {source[0]}
    </ArrowLink>
  )
}

function NetCalculator() {
  return (
    <div className="calculation-example">
      <p>
        Source example: $2,000 − $400 − (100 miles × $1.45/mile) = $1,455.
        This formula estimates payout less fuel and a modeled deadhead cost;
        it does not include every operating expense.
      </p>
      <form className="net-calculator" data-net-calculator hidden aria-label="Illustrative load economics" aria-describedby="calculator-limits">
        <p id="calculator-limits" className="calculator-limits">Use $0–$1,000,000 for payout and fuel, and 0–100,000 miles for deadhead. Dollar values accept cents; miles accept tenths.</p>
        <label htmlFor="calc-payout">Payout ($)
          <input id="calc-payout" name="payout" type="number" min="0" max="1000000" step="0.01" defaultValue="2000" aria-describedby="calculator-limits calculator-message" required />
        </label>
        <label htmlFor="calc-fuel">Fuel estimate ($)
          <input id="calc-fuel" name="fuel" type="number" min="0" max="1000000" step="0.01" defaultValue="400" aria-describedby="calculator-limits calculator-message" required />
        </label>
        <label htmlFor="calc-deadhead">Deadhead (miles)
          <input id="calc-deadhead" name="deadhead" type="number" min="0" max="100000" step="0.1" defaultValue="100" aria-describedby="calculator-limits calculator-message" required />
        </label>
        <div className="calculation-result">
          <span>Illustrative net estimate</span>
          <output htmlFor="calc-payout calc-fuel calc-deadhead" aria-live="polite">$1,455.00</output>
          <p id="calculator-message" data-calculator-message role="status">Fixed deadhead assumption: $1.45 per mile. Demo calculation, not realized profit.</p>
        </div>
        <button type="reset">Reset example</button>
      </form>
    </div>
  )
}

// A screenshot with a darkSrc gets one image per theme, like ProjectVisual.
function screenshotVariants(screenshot) {
  return screenshot.darkSrc
    ? [['theme-light', screenshot.src], ['theme-dark', screenshot.darkSrc]]
    : [[undefined, screenshot.src]]
}

export default function CaseStudy({ project, nextProject }) {
  const detail = project.caseStudy
  const shots = screenshotVariants(project.screenshot)
  const architecture = project.sections.find(([heading]) => heading === 'Architecture')[1]
  const scope = project.sections.find(([heading]) => heading === 'Current scope')[1]
  return (
    <article className="case-study">
      <a className="back-link" href="/#work">← Back to featured projects</a>
      <header className="case-header">
        <p className="eyebrow">{project.category} / Case study</p>
        <h1>{project.name}</h1>
        <p className="case-premise">{project.premise}</p>
        <p className="case-summary">{project.summary}</p>
        <dl className="case-facts">
          <div><dt>My role</dt><dd>{detail.role || 'Individual project · design and implementation'}</dd></div>
          <div><dt>Engineering focus</dt><dd>{detail.focus}</dd></div>
          <div><dt>Evidence snapshot</dt><dd>{detail.result}</dd></div>
          <div><dt>Status</dt><dd>{project.status}</dd></div>
        </dl>
        <p className="methods">{project.methods}</p>
        <div className="case-actions">
          {detail.demo && <ArrowLink href={detail.demo.href}>{detail.demo.label}</ArrowLink>}
          <ArrowLink href="#walkthrough">Follow the walkthrough</ArrowLink>
          <ArrowLink href="#evidence">Inspect the evidence</ArrowLink>
          {detail.alias && <ArrowLink href="#alias-study">Invented-name results</ArrowLink>}
          {detail.findings && <ArrowLink href="#findings">Reward hacks found</ArrowLink>}
          {/* The brand buttons wrap as one group, so they stay side by side. */}
          <span className="case-brand-links">
            <GitHubLink href={project.repo} aria-label={`${project.name} on GitHub`} />
            {detail.dataset && <HuggingFaceLink href={detail.dataset.href} aria-label={detail.dataset.ariaLabel} />}
          </span>
        </div>
      </header>
      <figure className="product-screenshot">
        {shots.map(([theme, src]) => (
          <a key={src} className={theme} data-full-image href={src} aria-label={`View full-size ${project.name} screenshot`}>
            <img src={src} alt={project.screenshot.alt} width={project.screenshot.width} height={project.screenshot.height} loading="lazy" decoding="async" />
          </a>
        ))}
        <figcaption>
          <div className="screenshot-caption">
            <p>{project.screenshot.caption}</p>
            {project.screenshot.credit && (
              <p>Guitar signal: <a href={project.screenshot.credit.href}>{project.screenshot.credit.label}</a>{' '}
                (<a href={project.screenshot.credit.license}>CC BY 4.0</a>), visualized with compression.</p>
            )}
          </div>
          {shots.map(([theme, src]) => (
            <a key={src} className={theme} data-full-image href={src}>View full size <span className="arrow" aria-hidden="true"><span>↗</span></span></a>
          ))}
        </figcaption>
      </figure>
      <div className="reading-column">
        <section><h2>The problem</h2><p>{project.problem}</p></section>
        <section><h2>{detail.role ? 'Who did what' : 'My contribution'}</h2><p>{project.contribution}</p></section>
        <section id="evidence">
          <h2>Evidence at a glance</h2>
          <p>{detail.evidenceIntro}</p>
          <div className="evidence-scroll" tabIndex="0" role="region" aria-label={`${project.name} evidence table`}>
            <table className="evidence-table">
              <caption>Results, conditions, and what they establish</caption>
              <thead><tr><th scope="col">Check</th><th scope="col">Result</th><th scope="col">Conditions and limits</th></tr></thead>
              <tbody>{detail.evidence.map(([check, result, conditions]) => (
                <tr key={check}><th scope="row">{check}</th><td data-label="Result">{result}</td><td data-label="Conditions and limits">{conditions}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <SourceLink project={project} source={detail.evidenceSource} />
          {detail.extraEvidenceSource && <SourceLink project={project} source={detail.extraEvidenceSource} />}
          {detail.dataset && (
            <div className="dataset-link">
              <HuggingFaceLink href={detail.dataset.href} aria-label={detail.dataset.ariaLabel}>{detail.dataset.label}</HuggingFaceLink>
            </div>
          )}
        </section>
        <section id="architecture">
          <h2>Architecture</h2><p>{architecture}</p>
          {detail.flows.map(flow => (
            <figure className="architecture-flow" key={flow.label}>
              <figcaption>{flow.label}</figcaption>
              <ol>{flow.steps.map(step => <li key={step}>{step}</li>)}</ol>
              <p className="flow-boundary">{flow.boundary}</p>
            </figure>
          ))}
        </section>
        <section id="engineering-decisions">
          <h2>A consequential decision</h2>
          <dl className="decision-story">
            <div><dt>Constraint</dt><dd>{detail.decision.constraint}</dd></div>
            <div><dt>Alternative</dt><dd>{detail.decision.alternative}</dd></div>
            <div><dt>{detail.decision.choiceLabel || 'My choice'}</dt><dd>{detail.decision.choice}</dd></div>
            <div><dt>Consequence</dt><dd>{detail.decision.consequence}</dd></div>
          </dl>
          <SourceLink project={project} source={detail.decision.source} />
        </section>
        {detail.findings && (
          <section id="findings" aria-labelledby="findings-heading">
            <h2 id="findings-heading">{detail.findings.heading}</h2>
            <p>{detail.findings.intro}</p>
            <dl className="decision-story">
              {detail.findings.items.map(([title, text, source]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text} <SourceLink project={project} source={source} /></dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {detail.alias && (
          <section id="alias-study" aria-labelledby="alias-study-heading">
            <h2 id="alias-study-heading">{detail.alias.heading}</h2>
            <p>{detail.alias.intro}</p>
            <p>{detail.alias.prediction.intro}</p>
            <blockquote className="prediction-quote"><p>{detail.alias.prediction.quote}</p></blockquote>
            <SourceLink project={project} source={detail.alias.prediction.source} />
            <div className="evidence-scroll" tabIndex="0" role="region" aria-label="Alias-transfer results table">
            <table className="evidence-table">
              <caption>{detail.alias.caption}</caption>
              <thead><tr><th scope="col">Arm</th><th scope="col">Success</th><th scope="col">Detail</th></tr></thead>
              <tbody>
                {detail.alias.results.map(([arm, rate, note]) => (
                  <tr key={arm}><th scope="row">{arm}</th><td data-label="Success">{rate}</td><td data-label="Detail">{note}</td></tr>
                ))}
              </tbody>
            </table>
            </div>
            <h3>How it was measured</h3><p>{detail.alias.measurement}</p>
            <h3>Against the prediction</h3><p>{detail.alias.outcome}</p>
            <h3>Limits</h3><p>{detail.alias.limits}</p>
            <ul>{detail.alias.sources.map(source => <li key={source[1]}><SourceLink project={project} source={source} /></li>)}</ul>
          </section>
        )}
        <section id="walkthrough">
          <h2>Guided walkthrough</h2><p>{detail.walkthrough.intro}</p>
          <ol className="walkthrough-steps">
            {detail.walkthrough.steps.map(([title, text], index) => (
              <li key={title}>
                <details open={index === 0}>
                  <summary><span className="step-number">0{index + 1}</span>{title}</summary>
                  <p>{text}</p>
                  {detail.walkthrough.images?.[index] && (
                    <figure className="walkthrough-capture">
                      <a data-full-image href={detail.walkthrough.images[index].src} aria-label={`View full-size ${title} capture`}>
                        <img src={detail.walkthrough.images[index].src} alt={detail.walkthrough.images[index].alt} width={detail.walkthrough.images[index].width || 3200} height={detail.walkthrough.images[index].height || 2200} loading="lazy" decoding="async" />
                      </a>
                      <figcaption>{detail.walkthrough.images[index].caption}</figcaption>
                    </figure>
                  )}
                </details>
              </li>
            ))}
          </ol>
          {detail.walkthrough.calculator && <NetCalculator />}
          <SourceLink project={project} source={detail.walkthrough.source} />
          {detail.walkthrough.captureSource && <ArrowLink href={detail.walkthrough.captureSource}>Capture conditions and observations</ArrowLink>}
        </section>
        {detail.prediction && (
          <section id="prediction">
            <h2>The prediction, tested</h2>
            <p>{detail.prediction.intro}</p>
            <blockquote className="prediction-quote">
              {detail.prediction.quotes.map(quote => <p key={quote}>{quote}</p>)}
            </blockquote>
            <p>{detail.prediction.outcome}</p>
            <SourceLink project={project} source={detail.prediction.source} />
          </section>
        )}
        <section><h2>Current scope</h2><p>{scope}</p></section>
        <section className="sources">
          <h2>Source evidence</h2>
          <p>Implementation and documentation pinned to the reviewed source revision.</p>
          <ul>
            {project.sources.map(source => <li key={source[1]}><SourceLink project={project} source={source} /></li>)}
            {detail.dataset && (
              <li><HuggingFaceLink href={detail.dataset.href} aria-label={detail.dataset.ariaLabel}>{detail.dataset.label}</HuggingFaceLink></li>
            )}
          </ul>
        </section>
        <div className="next-project">
          <p className="eyebrow">Continue exploring</p>
          <ArrowLink href={`/projects/${nextProject.slug}/`}>{nextProject.name}</ArrowLink>
        </div>
      </div>
    </article>
  )
}
