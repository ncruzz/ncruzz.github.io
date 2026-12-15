import { ArrowUpRight, BrainCircuit, Cloud, Database, Github, Mail } from 'lucide-react';
import resume from '../data/resume.json';
import ToolBeltPage from './ToolBeltPage';

const highlights = [
  {
    title: 'Fraud data and architecture',
    description: 'Build investigative data requirements, source-to-target mappings, and pipelines that support entity resolution and fraud detection.',
    icon: Database,
    tone: 'violet',
  },
  {
    title: 'Cloud data migration',
    description: 'Support Oracle-to-Snowflake and on-premises-to-AWS migrations with reconciliation, testing, and delivery.',
    icon: Cloud,
    tone: 'cyan',
  },
  {
    title: 'Data products and governance',
    description: 'Lead enterprise data product onboarding with lineage, data quality rules, metadata, and marketplace enablement.',
    icon: BrainCircuit,
    tone: 'amber',
  },
];

export default function ResumePage() {
  return <article className="resume-page">
    <header className="resume-magazine">
      <div className="resume-magazine-title">
        <p className="resume-kicker">BUSINESS DATA ANALYST / RESUME</p>
        <h1>{resume.name}.</h1>
        <p className="resume-magazine-role">{resume.roles[0].title}</p>
        <p className="resume-summary">{resume.summary}</p>
        <div className="resume-magazine-actions">
          <a href={`mailto:${resume.contact.email}`}><Mail size={15}/> Email Nathan</a>
          <a href="https://github.com/ncruzz" target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={13}/></a>
        </div>
      </div>
      <div className="resume-magazine-details">
        <div className="resume-magazine-clearance"><span>EXPERIENCE</span><strong>{resume.experience}</strong></div>
        <address className="resume-contact-grid">
          <div className="resume-contact-wide"><span className="resume-contact-label">EMAIL</span><a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a></div>
          <div className="resume-contact-wide"><span className="resume-contact-label">PHONE</span><a href={`tel:${resume.contact.phoneLink}`}>{resume.contact.phone}</a></div>
          <div className="resume-contact-wide"><span className="resume-contact-label">FOCUS</span><span>{resume.focus}</span></div>
        </address>
      </div>
    </header>
    <ToolBeltPage embedded/>
    <section className="portfolio-explore" aria-labelledby="explore-title"><div className="portfolio-section-heading"><div><p className="portfolio-eyebrow">CAREER HIGHLIGHTS</p><h2 id="explore-title">Data work with measurable outcomes.</h2></div></div><div className="portfolio-cards">
      {highlights.map(({ title, description, icon: Icon, tone }) => <article key={title} className={`portfolio-card tone-${tone}`}><Icon aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}
    </div></section>
    <div className="resume-layout"><div><section aria-labelledby="resume-experience"><h2 id="resume-experience" className="resume-section-title">Experience</h2>{resume.roles.map(role => <section className="resume-job" key={`${role.organization}-${role.title}`}><p className="resume-dates">{role.dates}</p><h3>{role.title}</h3><p className="resume-organization">{role.organization}</p>{role.paragraphs.map(text => <p key={text}>{text}</p>)}{role.bullets.length > 0 && <ul>{role.bullets.map(text => <li key={text}>{text}</li>)}</ul>}</section>)}</section><section className="resume-education" aria-labelledby="resume-education"><h2 id="resume-education" className="resume-section-title">Education</h2>{resume.education.map(item => <article key={`${item.school}-${item.credential}`}><h3>{item.school}</h3><p className="resume-dates">{item.dates}</p><p>{item.credential}</p></article>)}</section></div><aside><section aria-labelledby="resume-skills"><h2 id="resume-skills" className="resume-section-title">Skills</h2><ul>{resume.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></section></aside></div>
    <div className="resume-download-footer"><span>Connect with Nathan</span><a className="portfolio-primary" href={`mailto:${resume.contact.email}`}><Mail size={17}/> Email Nathan <ArrowUpRight size={15}/></a></div>
  </article>;
}
