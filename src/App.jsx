import { useEffect, useState } from 'react'
import { careerDetails, certificates, education, experiences, introduce, presentations, profile, projects, skills } from './resume.js'

const sectionTitles = {
  introduce: 'Introduce',
  experiences: 'Experiences',
  projects: 'Projects',
  presentation: 'Presentation',
  skills: 'Skills',
  education: 'Education',
  certificate: 'Certificate',
  career: '경력기술서',
}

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

// 스크롤을 내리면 나타나고, 지금 읽는 섹션을 강조하는 목차
function TableOfContents() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('introduce')

  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > 200)
      const passed = Object.keys(sectionTitles)
        .filter((id) => document.getElementById(id).getBoundingClientRect().top <= 120)
      setActive(passed.at(-1) ?? 'introduce')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav className={visible ? 'toc visible' : 'toc'} aria-label="목차">
      <ul>
        {Object.entries(sectionTitles).map(([id, title]) => (
          <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{title}</a></li>
        ))}
      </ul>
    </nav>
  )
}

function Tools() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'
  const themeLabel = next === 'dark' ? '다크 모드로 전환' : '라이트 모드로 전환'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#151918' : '#ffffff'
  }, [theme])

  const toggleTheme = () => {
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* 저장이 막힌 브라우저에서는 이번 방문에만 적용 */ }
  }

  return (
    <div className="tools">
      <button type="button" aria-label="인쇄 / PDF 저장" title="인쇄 / PDF 저장" onClick={() => window.print()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z" /></svg>
      </button>
      <button type="button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {next === 'dark'
            ? <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />
            : <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" />}
        </svg>
      </button>
    </div>
  )
}

function Section({ id, className = '', children }) {
  return (
    <section className={`section ${className}`} id={id}>
      <h2>{sectionTitles[id]}</h2>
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
      </header>

      <Section id="introduce">
        <div className="prose">{introduce.map((text) => <p key={text}>{text}</p>)}</div>
      </Section>
      <Section id="experiences"><Entries items={experiences} /></Section>
      <Section id="projects">
        {projects.map((project) => <Project project={project} key={project.title} />)}
      </Section>
      <Section id="presentation">
        {presentations.map((item) => <Project project={item} key={item.title} />)}
      </Section>
      <Section id="skills">
        <dl>
          {skills.map((skill) => (
            <div className="row skill" key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="education"><Entries items={education} /></Section>
      <Section id="certificate"><Entries items={certificates} /></Section>
      <Section id="career" className="career-section">
        {careerDetails.map((detail) => <CareerDetail detail={detail} key={detail.id} />)}
      </Section>
      <TableOfContents />
      <Tools />
    </main>
  )
}

export default App
