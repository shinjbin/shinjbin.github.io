import { careerDetails, certificates, education, experiences, profile, projects, skills } from './resume.js'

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
      <p className="side">{project.period}</p>
      <div>
        <h3>{project.title} <span className="org">{project.org}</span></h3>
        {project.role && <p className="sub">{project.role}</p>}
        {project.link && (
          <p className="sub"><a href={project.link.href} target="_blank" rel="noreferrer">{project.link.text}</a></p>
        )}
        <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        <p className="tech"><strong>Tech</strong> {project.tech.join(', ')}</p>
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
        <div className="topic" key={topic.title ?? detail.id}>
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
        <div>
          <h1>{profile.name} <span>{profile.nameEn}</span></h1>
          <p className="role">{profile.role}</p>
        </div>
        <button type="button" onClick={() => window.print()}>인쇄 / PDF 저장</button>
        <dl>
          {profile.contacts.map((contact) => (
            <div key={contact.label}>
              <dt>{contact.label}</dt>
              <dd><a href={contact.href}>{contact.text}</a></dd>
            </div>
          ))}
        </dl>
      </header>

      <Section title="Experiences"><Entries items={experiences} /></Section>
      <Section title="Projects">
        {projects.map((project) => <Project project={project} key={project.title} />)}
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
