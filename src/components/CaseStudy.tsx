import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import { projects, type Project } from "../data";
import { Waves } from "./Guilloche";

const rows = [
  ["Chance of a material breach this year", "25%", "14%"],
  ["Expected loss per year", "$2.2M", "$735K"],
  ["1-in-10 year loss", "$8.9M", "$3.7M"],
  ["1-in-20 year loss", "$11.6M", "$5.7M"],
  ["Cost of the controls", "$0", "$595K"],
];

type Case = {
  lede: string;
  paper: [string, string][];
  body: (p: Project) => ReactNode;
};

function BreachBody({ p }: { p: Project }) {
  return (
    <>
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

    </>
  );
}

const registerRows = [
  ["Very high (score 20 to 25)", "1", "0"],
  ["High, above appetite (10 to 16)", "9", "5"],
  ["Moderate or lower (9 or less)", "5", "10"],
  ["Expected loss per year", "$17.6M", "$5.9M"],
];

function RegisterBody({ p }: { p: Project }) {
  return (
    <>
      <section>
        <h2>The question</h2>
        <div>
          <p>
            A risk committee does not want a list of everything that could go wrong. It wants to know which risks are
            still too big after the controls already in place, who owns them, and what has been decided about each one.
            This register answers that for Harborline Financial, the same fictional regional fintech as my Breach Cost
            Forecast.
          </p>
        </div>
      </section>

      <section>
        <h2>The data</h2>
        <div>
          <p>
            Sixteen sample risks a fintech's GRC analyst would actually carry: phishing and account takeover, ransomware
            on core banking links, a vendor holding customer data, a VPN flaw on CISA's exploited-vulnerability list,
            business email compromise, an out-of-support server, and more. Each has a written risk statement, a role as
            owner, a NIST CSF 2.0 category, a treatment plan and review dates. Every figure is labeled as sample data.
          </p>
        </div>
      </section>

      <section>
        <h2>How it works</h2>
        <div>
          <ul className="case-list">
            <li>Likelihood and impact use five-level scales worded after NIST SP 800-30. Score is likelihood × impact, from 1 to 25, rated before controls (inherent), with current controls (residual) and at a target.</li>
            <li>The board's risk appetite is a residual score of 9. Anything higher needs a treatment plan with a due date, or an acceptance signed by an executive that expires. Treatments follow NIST SP 800-39: accept, mitigate, transfer or avoid.</li>
            <li>Scores become dollars with the standard formula: expected loss per year (ALE) equals the cost of one occurrence (SLE) times how often it is expected per year (ARO). The app flags a dollar estimate that doesn't match its impact score.</li>
            <li>The heat map's Movement view draws an arrow from each risk's score before controls to its score now, so the effect of the controls is the first thing you see.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>What it found</h2>
        <div>
          <p>The 15 open risks in the sample register:</p>
          <table className="case-table">
            <caption className="sr-only">The 15 open sample risks by level, before controls and with current controls</caption>
            <thead>
              <tr>
                <th scope="col">Measure</th>
                <th scope="col">Before controls</th>
                <th scope="col">With controls</th>
              </tr>
            </thead>
            <tbody>
              {registerRows.map(([m, a, b]) => (
                <tr key={m}>
                  <th scope="row">{m}</th>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Controls moved 12 of the 15 open risks to a lower score and cut expected loss by about two thirds. The
            five that remain above appetite are where the committee's time should go. Three have dated plans, one (an
            out-of-support server) is accepted by the CIO until it is retired, and one (a compromised open-source
            package in the mobile app) has a proposed fix but no approval yet, so it is the decision the committee has
            to make this quarter.
          </p>
        </div>
      </section>

      <figure className="case-figure">
        <img src={p.shots[1].src} alt={p.shots[1].alt} loading="lazy" width={1440} height={900} />
        <figcaption>Each risk is scored before controls, now and at a target, and priced in dollars. Patching and MFA took the VPN risk from 20 to 10, but 10 is still above appetite.</figcaption>
      </figure>

      <section>
        <h2>Built to be trusted</h2>
        <div>
          <p>
            Edits stay in the visitor's own browser; the app has no backend and a Content Security Policy blocks every
            network call. It exports an Excel workbook with live formulas, a CSV and a JSON backup, keeps a change history
            for each risk, and passed an automated accessibility check with zero violations on desktop and phone.
          </p>
        </div>
      </section>

      <figure className="case-figure">
        <img src={p.shots[2].src} alt={p.shots[2].alt} loading="lazy" width={1440} height={900} />
        <figcaption>The committee report prints on one page: both heat maps, the decisions needed, overdue reviews and key risk indicators over threshold.</figcaption>
      </figure>

      <section>
        <h2>Limitations and next steps</h2>
        <div>
          <ul className="case-list">
            <li>Harborline Financial and its risks are fictional. A real register would draw on incident history, audit findings and control testing.</li>
            <li>A 5×5 score is a judgment, and multiplying two ordinal scales has known weaknesses. The dollar column and the Breach Cost Forecast's simulation are there for the decisions where that matters.</li>
            <li>The likelihood-to-frequency and impact-to-dollar bands are my conventions for a mid-size fintech, shown on the page so a reviewer can challenge them.</li>
          </ul>
          <p>Next, I'd link each risk to the controls in a NIST CSF 2.0 self-assessment, so a failed control test raises the residual score automatically.</p>
        </div>
      </section>

      <section>
        <h2>What it shows</h2>
        <div>
          <p>
            The daily work of GRC, IT audit and compliance roles: writing a risk so someone can own it, scoring it
            consistently, holding it to an appetite, and getting a decision on paper. The dollar view connects it to the
            finance side, the same cost-and-risk thinking I used on BAE Systems' Independent Cost Evaluation team.
          </p>
        </div>
      </section>
    </>
  );
}

const kevRows = [
  ["Critical (score 70 or more)", "357"],
  ["High (50 to 69)", "108"],
  ["Medium or low (under 50)", "1,345"],
  ["Known use in ransomware campaigns", "362"],
];

function KevBody({ p }: { p: Project }) {
  return (
    <>
      <section>
        <h2>The question</h2>
        <div>
          <p>
            A vulnerability team never runs out of things to patch. CISA's Known Exploited Vulnerabilities catalog (KEV)
            narrows the list to flaws attackers are already using, but it still holds more than 1,800 of them. This app
            answers the next question: of those, which go first, and can the analyst explain why in one sentence?
          </p>
        </div>
      </section>

      <section>
        <h2>The data</h2>
        <div>
          <p>
            Two free public sources, pulled live. CISA's KEV feed gives each flaw's vendor, product, the date it was
            added, CISA's required action and due date, and whether it has been used in ransomware campaigns. FIRST.org's
            Exploit Prediction Scoring System (EPSS) adds the estimated chance of exploitation in the next 30 days and
            where that ranks against every other known vulnerability. The app refreshes itself when its copy is more than
            a day old. The figures below are from the December 2, 2026 pull, CISA catalog version 2026.11.30.
          </p>
        </div>
      </section>

      <section>
        <h2>How it works</h2>
        <div>
          <p>Each vulnerability gets a priority score from 0 to 100, built from three factors and nothing hidden:</p>
          <ul className="case-list">
            <li>Exploit likelihood, up to 50 points: the EPSS percentile times 50. A missing EPSS score adds nothing and is labeled, so it never reads as "safe".</li>
            <li>Ransomware, 30 points, when CISA reports use in ransomware campaigns.</li>
            <li>Recency, up to 20 points: 20 if added to KEV in the last 30 days, 10 if in the last 90.</li>
            <li>Tiers: Critical at 70 or more, High from 50, Medium from 30, Low below that.</li>
          </ul>
          <p>
            KEV alone says a flaw is being exploited; CVSS, the common severity score, says how bad it could be; EPSS
            estimates how likely exploitation is. The score leaves CVSS out on purpose: every entry here is already
            exploited, so likelihood and ransomware use separate them better than worst-case severity does.
          </p>
        </div>
      </section>

      <section>
        <h2>What it found</h2>
        <div>
          <p>Across all 1,810 entries:</p>
          <table className="case-table">
            <caption className="sr-only">KEV catalog entries by priority tier, December 2, 2026</caption>
            <thead>
              <tr>
                <th scope="col">Tier</th>
                <th scope="col">Vulnerabilities</th>
              </tr>
            </thead>
            <tbody>
              {kevRows.map(([m, a]) => (
                <tr key={m}>
                  <th scope="row">{m}</th>
                  <td>{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The top of the list is a Synology DiskStation flaw (CVE-2024-10441) at 94 out of 100: ransomware use, an EPSS
            percentile of 88% and added only 14 days earlier, with CISA's due date already passed. It outranks Log4j, which
            scores 80: Log4j has the highest possible exploit likelihood and known ransomware use, but it has been on the
            list since 2021, and most teams patched it long ago. The scoring rewards what is new and still open.
          </p>
        </div>
      </section>

      <figure className="case-figure">
        <img src={p.shots[1].src} alt={p.shots[1].alt} loading="lazy" width={1440} height={900} />
        <figcaption>Every score opens into the points behind it, in plain English, and a Copy ticket button turns it into a ready-to-paste remediation ticket.</figcaption>
      </figure>

      <section>
        <h2>Built to be trusted</h2>
        <div>
          <p>
            Calls to CISA and FIRST happen only on the server, at fixed addresses. The public can read the database but
            not write to it. Only the server's sync job writes, and a database lock limits it to one run an hour, so the
            Refresh button can't be used to flood the sources. Incoming feed data is validated (CVE format, dates, score
            ranges) and shown as plain text, with only valid HTTPS links made clickable. No accounts and no personal
            data. Automated tests cover the tier boundaries, due dates, filters and ticket text.
          </p>
        </div>
      </section>

      <figure className="case-figure">
        <img src={p.shots[2].src} alt={p.shots[2].alt} loading="lazy" width={1440} height={900} />
        <figcaption>The methodology page shows the formula and works it through on whichever vulnerability is ranked first that day.</figcaption>
      </figure>

      <section>
        <h2>Limitations and next steps</h2>
        <div>
          <ul className="case-list">
            <li>Ransomware use carries a lot of weight. A flaw without it can reach Critical only if it is brand new and at the very top of EPSS, so Critical is close to "ransomware-linked and likely". That is a deliberate choice, and one a real team should argue about.</li>
            <li>357 Critical entries is still more than any team patches in a week. The score ranks the catalog, not your network: it doesn't know which of these products you run.</li>
            <li>EPSS is a model's estimate, and CISA's due dates bind U.S. federal agencies only; everyone else uses them as a benchmark.</li>
          </ul>
          <p>
            Next, a "My Stack" view that matches the catalog against the products a company actually runs, then charts
            and a one-page patch brief for a manager.
          </p>
        </div>
      </section>

      <section>
        <h2>What it shows</h2>
        <div>
          <p>
            The core of a vulnerability management or SOC analyst's week: taking a feed too long to act on, ranking it
            with a method someone else can check, and handing off a fix with the reasoning attached. Choosing and
            defending the weights is the same judgment call as any risk model, the kind I worked with on BAE Systems'
            Independent Cost Evaluation team.
          </p>
        </div>
      </section>
    </>
  );
}

const CASES: Record<string, Case> = {
  "breach-cost-forecast": {
    lede: "A cyber-risk calculator that tells a CFO, in plain English and in dollars, what a breach could cost this year and which security controls are worth paying for.",
    paper: [
      ["Prepared by", "Grevaan Singh"],
      ["Date", "November 2026"],
      ["Scenario", "Harborline Financial, a fictional regional fintech"],
      ["Method", "FAIR-style Monte Carlo, 10,000 simulated years"],
      ["Basis", "IBM Cost of a Data Breach 2026; every other input labeled as an assumption"],
      ["How it was built", "Built with Claude; model and findings checked by me"],
    ],
    body: (p) => <BreachBody p={p} />,
  },
  "risk-register": {
    lede: "A cyber risk register that shows a risk committee which risks are still above appetite after controls, what each one costs a year, and what has been decided about it.",
    paper: [
      ["Prepared by", "Grevaan Singh"],
      ["Date", "November 2026"],
      ["Scenario", "Harborline Financial, a fictional regional fintech"],
      ["Method", "5×5 likelihood × impact, inherent → residual → target; ALE = SLE × ARO"],
      ["Basis", "NIST SP 800-30, SP 800-39 and CSF 2.0; sample risks and dollar bands labeled as such"],
      ["How it was built", "Built with Claude; scoring model, sample risks and findings checked by me"],
    ],
    body: (p) => <RegisterBody p={p} />,
  },
  "kev-patch-prioritizer": {
    lede: "A live vulnerability triage tool that ranks every flaw on CISA's actively-exploited list by what to patch first, and explains each rank in a sentence an analyst can paste into a ticket.",
    paper: [
      ["Prepared by", "Grevaan Singh"],
      ["Date", "December 2026"],
      ["Data", "CISA KEV catalog (live) and FIRST.org EPSS scores (live)"],
      ["Method", "0–100 priority score: EPSS percentile × 50 + ransomware 30 + recency up to 20"],
      ["Basis", "CISA BOD 22-01 due dates as a benchmark; figures from the December 2, 2026 pull"],
      ["How it was built", "Built in Lovable from my prompts; scoring model and code reviewed with Claude"],
    ],
    body: (p) => <KevBody p={p} />,
  },
};

export default function CaseStudy({ slug, onBack }: { slug: string; onBack: () => void }) {
  const p = projects.find((x) => x.slug === slug);
  const c = p ? CASES[p.slug] : undefined;
  if (!p || !c) {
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
        <p className="case-lede">{c.lede}</p>
        <div className="work-paper" aria-label="Work paper details">
          <Waves className="work-paper-lines" width={1200} height={220} lines={16} />
          <dl>
            {c.paper.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <span className="work-paper-micro" aria-hidden="true" data-micro={`GREVAANSINGH·WORKPAPER·${p.title.replace(/[^A-Za-z]/g, "").toUpperCase()}·`.repeat(3)} />
        </div>
        <div className="case-links">
          <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener">
            Open the live app <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="btn btn-secondary" href={p.repo} target="_blank" rel="noopener">
            <GitBranch size={18} aria-hidden="true" /> Code on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <figure className="case-hero" data-zoom-target>
        <img src={p.shots[0].src} alt={p.shots[0].alt} width={1440} height={900} />
      </figure>

      <div className="case-wrap case-body">
        {c.body(p)}

        <div className="case-end">
          <button className="btn btn-secondary" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> Back to the work
          </button>
          <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener">
            Open the live app <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </main>
  );
}
