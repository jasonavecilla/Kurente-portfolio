import house from './house.jpg'
import art from './art.svg?raw'
import { EMAIL } from './api.js'

const services = [
  ['Drafting support', 'AutoCAD floor plans and electrical layouts.'],
  ['Load estimates', 'Early estimates of connected load and voltage drop.'],
  ['Websites and apps', 'Company websites and web apps for contractors.'],
]
const steps = ['Send your inquiry.', 'Share the site details and plans.', 'We prepare the draft.',
  'A licensed engineer reviews it where required.', 'We turn over the files.']

export default function Sections({ onInquire }) {
  const Ask = ({ topic, alt, children }) => (
    <a className={alt ? 'btn alt' : 'btn'} href={`mailto:${EMAIL}?subject=${encodeURIComponent(topic)}`}
      onClick={e => { e.preventDefault(); onInquire(topic) }}>{children}</a>
  )
  return (
    <>
      <section>
        <h1>Web and electrical support for contractors</h1>
        <p>Kurente Labs is a startup building tools, websites and drafting support for electrical engineering contractors.</p>
        <Ask topic="Quote request">Request a quote</Ask><Ask topic="Early access" alt>Join early access</Ask>
        <div className="art" dangerouslySetInnerHTML={{ __html: art }} />
      </section>
      <section id="services" className="dark">
        <h2>Services</h2>
        <div className="grid">{services.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <small>Electrical plans for permits must be reviewed, signed and sealed by a licensed electrical engineer.</small>
      </section>
      <section id="system">
        <p><b>COMING SOON · IN DEVELOPMENT</b></p>
        <h2>A web application system for contractors</h2>
        <p>We are building a bigger system for electrical engineering contractors. Tell us what slows your work down.</p>
        <Ask topic="Early access">Join early access</Ask>
      </section>
      <section id="projects" className="dark">
        <h2>Project</h2>
        <img src={house} alt="Two-storey Recomono Residence" />
        <h3>Recomono Residence, Antipolo City</h3>
        <p>A two-storey residential electrical project with AutoCAD sheets.</p>
        <a className="btn" href="/portfolio.html#project">View the project</a>
      </section>
      <section id="tools">
        <h2>Free tools</h2><p>Load estimate, voltage drop and current calculators.</p>
        <a className="btn" href="/tools.html">Open the tools</a>
      </section>
      <section className="dark"><h2>How we work</h2><ol>{steps.map(s => <li key={s}>{s}</li>)}</ol></section>
      <section id="about">
        <h2>About the founder</h2>
        <p>Jason Avecilla is a web and app developer studying electrical engineering at MFI Polytechnic Institute.</p>
        <a className="btn alt" href="/portfolio.html">See the full portfolio</a>
      </section>
      <section id="contact" className="dark">
        <h2>Start a project</h2><p>Send the location, building type and what you need.</p>
        <Ask topic="Quote request">{EMAIL}</Ask>
      </section>
    </>
  )
}
