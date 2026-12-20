import { careerDetails, certificates, education, experiences, introduce, presentations, profile, projects, skills } from './resume.js'

const iconPaths = {
  Email: 'M2 4h20v2.2l-10 6.3L2 6.2V4Zm0 4.5 10 6.3 10-6.3V20H2V8.5Z',
  GitHub: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
  LinkedIn: 'M3 3h18v18H3V3Zm2.6 7v8.2h2.6V10H5.600Zm1.300-4.100a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3ZM10 10v8.200h2.600v-4.300c0-1.100.500-1.800 1.500-1.800s1.400.700 1.400 1.900v4.200h2.600v-4.800c0-2.300-1.200-3.500-2.900-3.500-1.300 0-2.100.600-2.600 1.400V10H10Z',
}

function ContactIcon({ label }) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={label}>
      <path fillRule="evenodd" d={iconPaths[label]} />
    </svg>
  )
}

function Section({ title, className = '', children }) {
  return (
    <section className={`section ${className}`}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Entries({ items }) {
  return items.map((item) => (
    <div className="row" key={item.title}>
      <p className="side">{item.period}</p>
      <div>
        <h3>{item.title}</h3>
        {item.detail && <p className="sub">{item.detail}</p>}
      </div>
    </div>
  ))
}

function Project({ project }) {
  return (
    <article className="row project">
      <p className="side">{project.period ?? project.side}</p>
      <div>
        <h3>{project.title} <span className="org">{project.org}</span></h3>
        {project.role && <p className="sub">{project.role}</p>}
        {project.link && (
          <p className="sub"><a href={project.link.href} target="_blank" rel="noreferrer">{project.link.text}</a></p>
        )}
        <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        {project.tech && <p className="tech"><strong>Tech</strong> {project.tech.join(', ')}</p>}
        {project.detailId && <a className="detail-link" href={`#${project.detailId}`}>경력기술서 보기</a>}
      </div>
    </article>
  )
}

// `백틱`으로 감싼 부분만 <code>로 바꿉니다.
function RichText({ text }) {
  return text.split('`').map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part))
}

function CareerDetail({ detail }) {
  return (
    <article className="career" id={detail.id}>
      <header>
        <h3>{detail.title}</h3>
        <p className="side">{detail.period}</p>
      </header>
      {detail.topics.map((topic) => (
        <div className="topic" id={topic.id} key={topic.title ?? detail.id}>
          {topic.title && <h4>{topic.title}</h4>}
          {topic.blocks.map((block) => (
            <div className="row" key={block.label}>
              <p className="block-label">{block.label}</p>
              <div className="prose">
                {block.paragraphs.map((text) => <p key={text}><RichText text={text} /></p>)}
              </div>
            </div>
          ))}
        </div>
      ))}
    </article>
  )
}

function App() {
  return (
    <main className="resume">
      <header className="profile">
        {profile.photo
          ? <img className="photo" src={profile.photo} alt={`${profile.name} 프로필 사진`} />
          : <div className="photo" aria-hidden="true" />}
        <div className="profile-info">
          <h1>{profile.name} <span>({profile.nameEn})</span></h1>
          <p className="role">{profile.role}</p>
          <ul className="contacts">
            {profile.contacts.map((contact) => (
              <li key={contact.label}>
                <ContactIcon label={contact.label} />
                <a href={contact.href}>{contact.text}</a>
              </li>
            ))}
          </ul>
        </div>
        <button type="button" onClick={() => window.print()}>인쇄 / PDF 저장</button>
      </header>

      <Section title="Introduce">
        <div className="prose">{introduce.map((text) => <p key={text}>{text}</p>)}</div>
      </Section>
      <Section title="Experiences"><Entries items={experiences} /></Section>
      <Section title="Projects">
        {projects.map((project) => <Project project={project} key={project.title} />)}
      </Section>
      <Section title="Presentation">
        {presentations.map((item) => <Project project={item} key={item.title} />)}
      </Section>
      <Section title="Skills">
        <dl>
          {skills.map((skill) => (
            <div className="row skill" key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Education"><Entries items={education} /></Section>
      <Section title="Certificate"><Entries items={certificates} /></Section>
      <Section title="경력기술서" className="career-section">
        {careerDetails.map((detail) => <CareerDetail detail={detail} key={detail.id} />)}
      </Section>
    </main>
  )
}

export default App
