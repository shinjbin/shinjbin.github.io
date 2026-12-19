import { useEffect, useState } from 'react'

const experiences = [
  {
    period: '2025.03 — 현재',
    company: 'LG CNS · 미래에셋생명 차세대',
    role: 'Backend Engineer',
    description: '보험금 지급 업무의 결재부터 이체, 고객 안내까지 이어지는 흐름을 설계하고 개발합니다.',
    points: [
      'Spring Boot와 Oracle 기반 지급 업무 통합 및 자동심사 개발',
      'MSA 전환을 고려한 책임 분리와 데이터 모델링',
      '2PC 범위 조정과 다건 처리로 커넥션 사용량 및 시스템 부하 개선',
      'Python 기반 호출 관계·CRUD 분석과 AS-IS → TO-BE 변환 자동화',
    ],
  },
  {
    period: '2023.09 — 2025.02',
    company: 'LG CNS · SGI서울보증 차세대',
    role: 'Software Engineer',
    description: '구상 업무의 백엔드와 화면을 개발하고, 대외기관 연계 배치와 오픈 안정화를 수행했습니다.',
    points: [
      'MDD, WebSquare, Oracle 기반 차세대 시스템 구축',
      '고객·상품 조회 공통화로 중복 로직 축소',
      '채무조정금액 및 채권카드 등 핵심 업무 산출',
    ],
  },
  {
    period: '2022.12 — 2023.02',
    company: 'Kakao · Database Platform',
    role: 'Backend Intern',
    description: 'MongoDB를 손쉽게 구성하고 운영할 수 있는 Mini-DBaaS의 백엔드와 배포 환경을 개발했습니다.',
    points: [
      'MongoDB 설치·백업·복구·샤딩 기능 개발',
      'Docker, Kubernetes 기반 실행 환경 및 CI/CD 구성',
    ],
  },
]

const projects = [
  {
    number: '01',
    title: 'Jaybee Lab',
    tag: 'Personal Platform',
    description: '아이디어를 실제 서비스로 운영하며 개발과 인프라 전 과정을 실험하는 개인 플랫폼입니다.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Kubernetes', 'ArgoCD'],
    link: 'https://www.jaybeelab.com',
  },
  {
    number: '02',
    title: '실시간 Excel 협업',
    tag: 'Web Application',
    description: '여러 사용자가 하나의 엑셀 문서를 동시에 편집하고 변경 사항과 커서를 실시간으로 공유하는 웹 애플리케이션입니다.',
    stack: ['React', 'Express', 'Socket.IO', 'AG Grid'],
  },
  {
    number: '03',
    title: 'Coding Agent',
    tag: 'AI Engineering',
    description: '계획 수립부터 코드 변경, 검증까지 수행하는 LLM 기반 코드 작성 에이전트를 설계하고 있습니다.',
    stack: ['Node.js', 'React', 'LLM API', 'Agent Loop'],
  },
]

const skillGroups = [
  { label: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'Express', 'MyBatis'] },
  { label: 'Data', items: ['Oracle', 'PostgreSQL', 'MongoDB', 'SQL'] },
  { label: 'Platform', items: ['Docker', 'Kubernetes', 'ArgoCD', 'GitHub Actions'] },
  { label: 'Frontend', items: ['React', 'JavaScript', 'WebSquare', 'ExBuilder'] },
]

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.54 9.54 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll('.reveal').forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight - 80) element.classList.add('visible')
      })
    }
    reveal()
    window.addEventListener('scroll', reveal, { passive: true })
    return () => window.removeEventListener('scroll', reveal)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="logo" href="#top" aria-label="홈으로 이동">JB<span>.</span></a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="주요 메뉴">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
        </nav>
        <a className="header-link" href="https://github.com/shinjbin" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
        <button className={menuOpen ? 'menu-button active' : 'menu-button'} type="button" aria-label="메뉴 열기" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
          <span /><span />
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow"><span /> BACKEND ENGINEER</p>
            <h1>복잡한 문제를<br /><em>단단한 시스템</em>으로.</h1>
            <p className="hero-copy">안녕하세요, 백엔드 엔지니어 <strong>신정빈</strong>입니다.<br />비즈니스의 복잡함을 이해하고 오래 신뢰할 수 있는 구조로 만듭니다.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#experience">경력 살펴보기 <ArrowIcon /></a>
              <a className="text-button" href="https://github.com/shinjbin" target="_blank" rel="noreferrer"><GithubIcon /> github.com/shinjbin</a>
            </div>
          </div>
          <div className="hero-meta"><span>SEOUL, KOREA</span><span className="scroll-label">SCROLL TO EXPLORE <i /></span></div>
        </section>

        <section className="section intro reveal" id="about">
          <div className="section-index">01 — ABOUT</div>
          <div className="intro-copy">
            <p className="large-copy">금융 도메인의 높은 복잡도 속에서<br /><span>안정성</span>과 <span>개발 생산성</span>을 함께 고민합니다.</p>
            <div className="intro-columns">
              <p>요구사항을 코드로 옮기는 데 그치지 않고, 업무 흐름과 데이터의 관계를 먼저 이해합니다. 트랜잭션 경계와 장애 상황까지 고려해 예측 가능한 시스템을 설계합니다.</p>
              <p>반복 작업은 자동화하고, 팀이 함께 쓰는 기능은 공통화합니다. 작게라도 직접 만들고 검증하며 더 나은 방식을 꾸준히 찾는 개발자입니다.</p>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-index reveal">02 — EXPERIENCE</div>
          <div className="section-heading reveal"><h2>경험으로 증명한<br />문제 해결의 과정</h2><p>2022 — NOW</p></div>
          <div className="timeline">
            {experiences.map((item, index) => (
              <article className="timeline-item reveal" key={item.company}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-content">
                  <div className="role-line"><h3>{item.company}</h3><span>{item.role}</span></div>
                  <p>{item.description}</p>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-index reveal">03 — SELECTED PROJECTS</div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.title}>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <span className="project-tag">{project.tag}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="chips">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.title} 방문`}><ArrowIcon /></a> : <div className="project-link muted"><ArrowIcon /></div>}
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-index reveal">04 — SKILLS</div>
          <div className="skills-layout">
            <div className="skills-heading reveal"><h2>도구보다<br />문제에 집중합니다.</h2><p>필요한 기술을 빠르게 익히고, 목적에 맞는 선택을 합니다.</p></div>
            <div className="skill-groups">
              {skillGroups.map((group, index) => (
                <div className="skill-row reveal" key={group.label}><span className="skill-number">0{index + 1}</span><h3>{group.label}</h3><p>{group.items.join(' · ')}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section reveal">
          <div className="section-index">05 — EDUCATION & CERTIFICATE</div>
          <div className="education-grid">
            <div><span>EDUCATION</span><h3>고려대학교</h3><p>컴퓨터학과 · 2017.03 — 2023.02</p></div>
            <div><span>CERTIFICATE</span><h3>정보처리기사</h3><p>한국산업인력공단 · 2023.06</p></div>
            <div><span>LANGUAGE</span><h3>TOEIC Speaking 170</h3><p>Advanced Low</p></div>
          </div>
        </section>

        <section className="contact-section reveal">
          <p className="eyebrow"><span /> LET&apos;S CONNECT</p>
          <h2>더 나은 시스템을 만드는<br />이야기를 나누고 싶습니다.</h2>
          <a href="https://github.com/shinjbin" target="_blank" rel="noreferrer">GitHub에서 보기 <ArrowIcon /></a>
        </section>
      </main>

      <footer><a className="logo" href="#top">JB<span>.</span></a><p>© {new Date().getFullYear()} JEONGBIN SHIN</p><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
