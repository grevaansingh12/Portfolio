import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import { projects } from "../data";
import { Waves } from "./Guilloche";

const rows = [
  ["Chance of a material breach this year", "25%", "14%"],
  ["Expected loss per year", "$2.2M", "$735K"],
  ["1-in-10 year loss", "$8.9M", "$3.7M"],
  ["1-in-20 year loss", "$11.6M", "$5.7M"],
  ["Cost of the controls", "$0", "$595K"],
];

export default function CaseStudy({ slug, onBack }: { slug: string; onBack: () => void }) {
  const p = projects.find((x) => x.slug === slug);
  if (!p || p.slug !== "breach-cost-forecast") {
    return (
      <main className="case" id="main">
        <div className="case-wrap">
          <button className="back" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> Back to the work
          </button>
          <h1 className="case-title" tabIndex={-1}>That project isn't written up yet.</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="case" id="main">
      <div className="case-wrap">
        <button className="back" onClick={onBack}>
          <ArrowLeft size={18} aria-hidden="true" /> Back to the work
        </button>
        <h1 className="case-title" tabIndex={-1}>
          {p.title}
        </h1>
        <p className="case-lede">
          A cyber-risk calculator that tells a CFO, in plain English and in dollars, what a breach could cost this year
          and which security controls are worth paying for.
        </p>
        <div className="work-paper" aria-label="Work paper details">
          <Waves className="work-paper-lines" width={1200} height={220} lines={16} />
          <dl>
            <div>
              <dt>Prepared by</dt>
              <dd>Grevaan Singh</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>November 2026</dd>
            </div>
            <div>
              <dt>Scenario</dt>
              <dd>Harborline Financial, a fictional regional fintech</dd>
            </div>
            <div>
              <dt>Method</dt>
              <dd>FAIR-style Monte Carlo, 10,000 simulated years</dd>
            </div>
            <div>
              <dt>Basis</dt>
              <dd>IBM Cost of a Data Breach 2026; every other input labeled as an assumption</dd>
            </div>
            <div>
              <dt>How it was built</dt>
              <dd>Built with Claude; model and findings checked by me</dd>
            </div>
          </dl>
          <span className="work-paper-micro" aria-hidden="true" />
        </div>
        <div className="case-links">
          <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener">
            Open the live app <ArrowUpRight size={18} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span></a>
          <a className="btn btn-secondary" href={p.repo} target="_blank" rel="noopener">
            <GitBranch size={18} aria-hidden="true" /> Code on GitHub
          <span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>

      <figure className="case-hero" data-zoom-target>
        <img src={p.shots[0].src} alt={p.shots[0].alt} width={1440} height={900} />
      </figure>

      <div className="case-wrap case-body">
        <section>
          <h2>The question</h2>
          <div>
            <p>
              Security teams ask for budget in the language of threats. CFOs decide in the language of money. This tool
              puts a breach into that second language for Harborline Financial, a fictional mid-size regional fintech:
              how likely is a material breach this year, what would it cost, and which controls pay for themselves?
            </p>
          </div>
        </section>

        <section>
          <h2>The data</h2>
          <div>
            <p>
              Cost ranges start from IBM's 2026 Cost of a Data Breach benchmarks: $4.99M global average, $11.5M in the
              U.S., and $6.3M for financial services, which is the default "most likely" cost. Every assumption is an
              editable input, and the effect of each control is labeled as an assumption rather than a fact.
            </p>
          </div>
        </section>

        <section>
          <h2>How it works</h2>
          <div>
            <p>It follows the FAIR approach to risk: how often a loss happens, times how big it is, as ranges rather than single numbers.</p>
            <ul className="case-list">
              <li>Breaches per year come from a Poisson distribution, the standard model for counting rare events. The cost of each one comes from a PERT distribution, a smooth range built from low, most-likely and high estimates.</li>
              <li>The model runs 10,000 simulated years, once without controls and once with them.</li>
              <li>Both runs share the same random draws, so a difference in results comes from the control, not from sampling noise.</li>
              <li>A loss-exceedance curve shows the chance that a year's loss passes each amount. The area under each curve equals its expected loss.</li>
            </ul>
            <p>
              A sanity check on the simulation: about 0.28 breaches a year times an average cost of about $7.4M per
              breach gives roughly $2.1M a year, against the simulated $2.2M; and 0.28 breaches a year implies a
              1&nbsp;−&nbsp;e<sup>−0.28</sup> ≈ 25% chance of at least one, which matches.
            </p>
          </div>
        </section>

        <section>
          <h2>What it found</h2>
          <div>
            <p>With the default scenario:</p>
            <table className="case-table">
              <caption className="sr-only">Default scenario results, now and with the four selected controls</caption>
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Now</th>
                  <th scope="col">With 4 controls</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([m, a, b]) => (
                  <tr key={m}>
                    <th scope="row">{m}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              The four controls cost $595K a year and save $826K net. Two findings matter more than the headline. The
              median year has no breach at all, so the CFO should plan against the 1-in-20 year, not the average.
              And controls overlap: together they remove $1.4M of expected loss, but $2.0M if you add up each one on its
              own. One control, security AI and automation at $700K a year, doesn't pay back at this risk level. The
              tool says so instead of rubber-stamping the spend.
            </p>
          </div>
        </section>

        <figure className="case-figure">
          <img src={p.shots[1].src} alt={p.shots[1].alt} loading="lazy" width={1440} height={900} />
          <figcaption>Each control is simulated on its own against today's risk, then ranked by net benefit and return on security investment (ROSI: what a control saves, minus its cost, divided by its cost).</figcaption>
        </figure>

        <section>
          <h2>Built to be trusted</h2>
          <div>
            <p>
              The app has no backend, no API keys and makes no third-party requests, and a Content Security Policy
              enforces that. It passed an automated accessibility check with zero violations on desktop and phone. A
              one-page CFO brief prints straight to PDF.
            </p>
          </div>
        </section>

        <figure className="case-figure">
          <img src={p.shots[2].src} alt={p.shots[2].alt} loading="lazy" width={1440} height={900} />
          <figcaption>The one-page brief a CFO would actually read.</figcaption>
        </figure>

        <section>
          <h2>Limitations and next steps</h2>
          <div>
            <ul className="case-list">
              <li>Harborline Financial is fictional. The defaults show the method; a real company would replace them with its own incident history and estimates.</li>
              <li>How much each control cuts breaches or costs is an assumption, labeled as one in the app, not a measured result.</li>
              <li>IBM's figures are averages across many breaches. A single firm's costs can sit far from them, which is why the model works in ranges.</li>
            </ul>
            <p>
              Next, I'd add a chart showing which assumption moves the answer most, and let a user load their own
              estimates instead of editing the defaults.
            </p>
          </div>
        </section>

        <section>
          <h2>What it shows</h2>
          <div>
            <p>
              Risk quantification for GRC and security analyst roles, and cost modeling for finance roles. Three-point
              estimating and Monte Carlo simulation are the same tools I used on BAE Systems' Independent Cost
              Evaluation team, pointed at cyber risk instead of program cost.
            </p>
          </div>
        </section>

        <div className="case-end">
          <button className="btn btn-secondary" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> Back to the work
          </button>
          <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener">
            Open the live app <ArrowUpRight size={18} aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </main>
  );
}
