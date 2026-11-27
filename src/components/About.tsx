import ScanHeading from "./ScanHeading";
import { experience, logos } from "../data";
import { SectionRosette } from "./Guilloche";


export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <SectionRosette side="left" />
      <figure className="about-photo">
        <img src="img/headshot.jpg" alt="Grevaan Singh in a black suit and tie" width={960} height={1200} loading="lazy" />
      </figure>
      <div className="about-copy">
        <ScanHeading id="about-title">Nice to meet you.</ScanHeading>
        <p className="about-lede">
          I'm a Finance and Technology student at Bentley University, minoring in Cybersecurity and Business
          Administration, and I graduate in May 2027. I like problems where money and risk meet: what a control is worth,
          where an estimate could be wrong, and how to explain it to the person who has to sign off.
        </p>

        <ol className="timeline" aria-label="Experience">
          {experience.map((x) => (
            <li key={x.org}>
              <div className="tl-side">
                <p className="tl-when">{x.when}</p>
                <img className="tl-logo" src={x.logo.src} width={x.logo.w} height={x.logo.h} alt="" loading="lazy" />
              </div>
              <div>
                <h3>
                  {x.org} <span>· {x.role}</span>
                </h3>
                <p>{x.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <dl className="about-facts">
          <div>
            <dt>Education</dt>
            <dd className="fact-with-logo">
              <img className="fact-logo" src={logos.bentley.src} width={logos.bentley.w} height={logos.bentley.h} alt="" loading="lazy" />
              <span>Bentley University, B.S. Finance and Technology · 3.77 GPA · President's List ×4</span>
            </dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>Excel, SQL, Python, Tableau, Alteryx, QuickBooks, Deltek Cobra</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>English, Nepali, some Spanish</dd>
          </div>
          <div>
            <dt>Off the clock</dt>
            <dd>Club soccer, snowboarding, FIFA, and finding the next restaurant worth the drive</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
