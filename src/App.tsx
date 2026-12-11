import { useEffect, useState, type ReactNode } from 'react'
import { aboutData } from './data/about'
import { news } from './data/news'
import { publications, type Publication } from './data/publications'
import { experiences, internships, awards } from './data/experience'
import { initCompanion } from './companion'
import './App.css'

function Divider() { return <div className="divider"><hr /></div> }
function Section({ id, title, children, collapsible = false, action }: { id: string; title: string; children: ReactNode; collapsible?: boolean; action?: ReactNode }) {
  const heading = <h2 className="section-title"><span className="hash">//</span>{title}</h2>
  return <><Divider /><section className={`section${collapsible ? ' collapsible-section' : ''}`} id={id}>
    {collapsible ? <details><summary>{heading}<span className="collapse-indicator" aria-hidden="true" /></summary><div className="section-content">{children}</div></details> : <><div className="section-heading">{heading}{action}</div>{children}</>}
  </section></>
}
function Authors({ text }: { text: string }) {
  const names = text.split(', '); const display = names.length > 30 ? names.slice(0, 15).join(', ') + ', et al.' : text
  return <>{display.split(/(Jiajie Jin\*?)/g).map((part, i) => part.startsWith('Jiajie Jin') ? <strong key={i}>{part}</strong> : part)}</>
}
function Paper({ paper }: { paper: Publication }) {
  const figure = paper.image
  const venueClass = /NeurIPS/.test(paper.venue) ? 'venue-neurips' : /ACL/.test(paper.venue) ? 'venue-iclr' : /SIGIR|WebConf/.test(paper.venue) ? 'venue-colm' : 'venue-preprint'
  return <article className="pub-card anim">
    {figure && <div className="pub-image"><img src={figure} alt={`${paper.title} — overview`} loading="lazy" /></div>}
    <div className="pub-info">
      {paper.paperUrl ? <a className="pub-title" href={paper.paperUrl} target="_blank" rel="noopener noreferrer">{paper.title}</a> : <h3 className="pub-title">{paper.title}</h3>}
      <p className="pub-authors"><Authors text={paper.authors} /></p>
      <div className="pub-meta"><span className={`venue-badge ${venueClass}`}>{paper.venue}</span></div>
    </div>
  </article>
}

export default function App() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' } })
  const [showAll, setShowAll] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* Storage may be disabled. */ }
  }, [theme])
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.06, rootMargin: '0px 0px -30px 0px' })
    document.querySelectorAll('.anim').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [showAll])
  useEffect(() => initCompanion(), [])
  const social = [
    { label: 'Scholar', href: aboutData.scholar, path: 'M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z' },
    { label: 'GitHub', href: aboutData.github, path: 'M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.38-1.33-1.75-1.33-1.75-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 5.8c1.02 0 2.05.14 3.01.41 2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z' },
    { label: 'Email', href: `mailto:${aboutData.email}`, path: 'M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67zM22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908z' },
  ]
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <nav className="nav" aria-label="Main navigation"><div className="nav-inner"><a className="nav-logo" href="#">Jiajie Jin</a><div className="nav-links"><a href="#news">News</a><a href="#research">Research</a><a href="#awards">Awards</a><button id="theme-toggle" aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? '☀️' : '🌙'}</button></div></div></nav>
    <main id="main">
      <section className="hero"><div className="hero-inner"><div className="hero-text"><h1>Jiajie Jin <span className="cn-name">金佳杰</span></h1><p className="tagline">// PhD Student · Renmin University of China</p><p className="bio">I am a second-year PhD student at the <a href="https://ai.ruc.edu.cn/">Gaoling School of Artificial Intelligence, Renmin University of China</a>, advised by Prof. <a href="http://playbigdata.ruc.edu.cn/dou/">Zhicheng Dou</a>. I am currently a research intern at Shanghai AI Laboratory. Previously, I interned at Microsoft Research Asia and Alibaba Tongyi Lab. I received my bachelor's degree in Statistics from USTC.<br /><br />{aboutData.researchIntro}</p><div className="social-links">{social.map(s => <a className="social-link" key={s.label} href={s.href}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} /></svg>{s.label}</a>)}</div></div><div className="hero-photo"><img src={aboutData.avatar} alt="Jiajie Jin" /></div></div></section>
      <Section id="news" title="News"><div className="news-fade"><div className="news-list" tabIndex={0} aria-label="Research news, scroll for more">
        {news.map((item, index) => <div className="news-item" key={`${item.date}-${index}`}><time className="news-date" dateTime={item.date.replaceAll('.', '-')}>{item.date}</time><span className="news-text">{item.content.map((part, i) => typeof part === 'string' ? part : <a href={part.href} key={i}>{part.text}</a>)}</span></div>)}
      </div></div></Section>
      <Section id="research" title="Research" action={<button className="view-all" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? 'View selected' : 'View all'}</button>}><div className="pub-list">{publications.filter(p => (showAll || p.highlight || p.authorPosition === 1)).map(p => <Paper key={p.title} paper={p} />)}</div></Section>
      <Section collapsible id="experience" title="Experience"><div className="pub-list">{internships.map(x => <article className="pub-card anim" key={x.company}><div className="pub-info"><h3 className="pub-title">{x.company}</h3><p className="pub-authors">{x.team} · {x.period}</p><p className="project-description">{x.topic}</p>{x.mentor && <p className="pub-authors">Mentor: {x.mentor}</p>}</div></article>)}</div></Section>
      <Section collapsible id="education" title="Education"><div className="pub-list">{experiences.map(x => <article className="pub-card anim" key={x.period}><div className="pub-info"><h3 className="pub-title">{x.institution}</h3><p className="project-description">{x.role}</p><p className="pub-authors">{x.department} · {x.period}</p>{x.advisor && <p className="pub-authors">Advisor: <a href={x.advisorUrl}>{x.advisor}</a></p>}</div></article>)}</div></Section>
      <Section collapsible id="awards" title="Awards"><div className="pub-list">{awards.map(x => <article className="pub-card anim" key={x.title}><div className="pub-info"><h3 className="pub-title">{x.title}</h3><div className="pub-meta"><span className="venue-badge venue-award">{x.date}</span></div></div></article>)}</div></Section>
    </main>
    <aside className="visitors" aria-label="Visitor statistics">
      <iframe src={`/visitor-map.html?theme=${theme}`} title="Map of all-time visitor origins" width="420" height="350" referrerPolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" />
    </aside>
    <footer><p>© {new Date().getFullYear()} Jiajie Jin · <a href={`mailto:${aboutData.email}`}>{aboutData.email}</a></p><p className="design-credit">Design adapted from <a href="https://rulinshao.github.io/">Rulin Shao</a>.</p></footer>
    <button id="kirby-wrap" aria-label="Say hello to the pixel companion"><span id="kirby-inner"><span id="kirby-bubble" role="status">Hello!</span><canvas id="kirby-canvas" width="16" height="16" aria-hidden="true" /><span id="kirby-shadow" /></span></button>
  </>
}
