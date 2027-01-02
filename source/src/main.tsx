/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from 'framer-motion'
import {
  Github,
  Linkedin,
  Menu,
  X,
  Download,
  Sun,
  Moon,
  Mail,
  Play,
  Pause,
  Route,
  Armchair,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitMerge,
  ZoomIn,
  Trophy,
  BookOpen,
  Copy,
  Check,
  Headphones,
  BarChart3,
  Boxes,
  MessagesSquare,
  FileText,
  Network,
  Kanban,
  GitBranch,
  RotateCcw,
  Braces,
  Database,
  Wrench,
  Layers,
} from 'lucide-react'
import { projects, Demo, home } from './demos'
import { LiveScene } from './scenes/LiveScene'
import { Horizon } from './Horizon'
import './style.css'
import './demo.css'
const email = 'chandankumark1872006@gmail.com',
  linkedin = 'https://www.linkedin.com/in/chandan-kumar-k-428170383/'
const links = [
  ['home', 'Home'],
  ['projects', 'Work'],
  ['open-source', 'Open source'],
  ['about', 'About'],
  ['contact', 'Contact'],
]
const extras = [
  {
    name: 'VoxDesk',
    description:
      'A Windows voice assistant with local Whisper recognition and spoken approvals.',
    slug: 'VoxDesk',
    icon: Headphones,
  },
  {
    name: 'ColdChain Sentinel',
    description:
      'A temperature monitor that records readings and flags critical excursions.',
    slug: 'coldchain-sentinel',
    icon: BarChart3,
  },
  {
    name: 'Order Matching Engine',
    description:
      'An in-memory C++ order book that prioritizes orders by price and arrival time.',
    slug: 'low-latency-trading-engine',
    icon: Boxes,
  },
  {
    name: 'Pub/Sub Chat Server',
    description:
      'A multithreaded C++ server that routes TCP messages to people in the same room.',
    slug: 'distributed-pubsub-chat-server',
    icon: MessagesSquare,
  },
  {
    name: 'Résumé Matcher',
    description:
      'Compares a PDF résumé with a job description using TF-IDF and cosine similarity.',
    slug: 'AI-Resume-Matcher',
    icon: FileText,
  },
  {
    name: 'SDN Static Routing',
    description:
      'A Mininet lab for checking OpenFlow forwarding rules, network connectivity and bandwidth.',
    slug: 'sdn-static-routing',
    icon: Network,
  },
  {
    name: 'SprintFlow',
    description:
      'A team sprint planner. I worked on offline updates and the audit history synced through Supabase.',
    slug: 'Darshanpawar7/SE-SRS',
    icon: Kanban,
  },
  {
    name: 'DevOps Automation',
    description:
      'A collection of proposed GitHub Actions workflows and release scripts for two applications.',
    slug: 'DevOps-Automation',
    icon: GitBranch,
  },
]
const prs = [
  [
    'acmrvce/rvce-cli-opensource',
    '77',
    'Added a command to divide names into random teams',
    'Dec 27, 2026',
  ],
  [
    'acmrvce/rvce-cli-opensource',
    '56',
    'Tested error messages for invalid attendance inputs',
    'Dec 25, 2026',
  ],
  [
    'esploro-group/autoxgb',
    '567',
    'Added clear errors for unknown logging levels',
    'Dec 24, 2026',
  ],
]
const trainings = [
  ['Certification', 'Python (Basic) · HackerRank', 'Dec 2024'],
  [
    'Workshop',
    'Code-Think-Crack · Python and ML interview preparation',
    'Feb 2026',
  ],
  [
    'Workshop',
    'Azure 101 · Microsoft Learn Student Ambassadors, PES University',
    'Mar 2026',
  ],
  [
    'Workshop',
    'Fundamentals of Analytics on AWS · Rotaract PESU ECC and Nexus AWS',
    'Mar 2026',
  ],
  [
    'Hackathons',
    'Adobe University Hackathon, Bit_N_Build, PathSnap ML, Omnikon, Smart India Hackathon internal round and Cryovault CTF',
    '2026',
  ],
]
function BharatCertificate() {
  const viewer = useRef<HTMLDialogElement>(null)
  const image = './gemini-for-bharat.webp'

  return (
    <>
      <div className="training" id="gemini-for-bharat">
        <span>Certificate</span>
        <p>
          Gemini for Bharat Challenge · Participation · Sattva Human{' '}
          <button
            className="certificateLink"
            aria-haspopup="dialog"
            aria-controls="certificate-viewer"
            onClick={() => viewer.current?.showModal()}
          >
            View certificate
          </button>
        </p>
        <time>2026</time>
      </div>
      <dialog
        ref={viewer}
        id="certificate-viewer"
        aria-labelledby="certificate-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close()
        }}
      >
        <div className="certificateContent">
          <div className="viewerBar">
            <h2 id="certificate-title">Gemini for Bharat Challenge</h2>
            <button
              className="square"
              aria-label="Close certificate"
              onClick={() => viewer.current?.close()}
            >
              <X />
            </button>
          </div>
          <a
            href={image}
            target="_blank"
            rel="noreferrer"
            title="Open full-size certificate in a new tab"
          >
            <img
              src={image}
              width="1138"
              height="756"
              alt="Certificate of Participation awarded to Chandan Kumar K by Sattva Human for attending the Gemini for Bharat Challenge. Signed by Tanya Anand."
            />
          </a>
          <div className="certificateFooter">
            <span>Chandan Kumar K · 2026</span>
            <a href={image} className="plain" target="_blank" rel="noreferrer">
              <ZoomIn aria-hidden="true" /> Full size
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}

const resume = './Chandan-Kumar-K-Resume.pdf'
const external = { target: '_blank', rel: 'noreferrer' }

const symbols = [GitMerge, Route, Armchair, GraduationCap]
const order = [1, 0, 2, 3],
  captions = [
    'Merge testing',
    'Route optimization',
    'Real-time booking',
    'Campus recruitment',
  ]
const ease = [0.22, 0.81, 0.24, 1] as const
type Phase = 'home' | 'enter' | 'exit' | 'work'
type Navigate = (to: string) => void
function Mark() {
  return (
    <svg
      viewBox="0 0 60 39"
      aria-hidden="true"
      fill="none"
      className="monogram"
    >
      <path
        stroke="currentColor"
        strokeWidth="5.4"
        d="M28 5.4A15.6 15.6 0 1 0 28 33.2 M30 2V37 M51 2.5L33 19.5L51 36.5"
      />
      <circle cx="56" cy="33" r="3.4" fill="currentColor" />
    </svg>
  )
}
function Header({
  night,
  toggle,
  go,
  phase,
}: {
  night: boolean
  toggle: () => void
  go: Navigate
  phase: Phase
}) {
  const [current, setCurrent] = useState('home'),
    [menu, open] = useState(false)
  const asPage = phase === 'work'
  useEffect(() => {
    const track = () => {
      if (!asPage) {
        setCurrent('home')
        return
      }
      const threshold = window.innerHeight * 0.32
      const visible = links
        .slice(1)
        .filter(
          ([id]) =>
            document.getElementById(id)!.getBoundingClientRect().top <
            threshold,
        )
      setCurrent(
        window.scrollY + window.innerHeight >= document.body.scrollHeight - 4
          ? 'contact'
          : visible.at(-1)?.[0] || 'projects',
      )
    }
    const away = (e: Event) => {
      if (!(e.target as Element).closest('header')) open(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu) {
        open(false)
        document.getElementById('toggle-menu')?.focus()
      }
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    window.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', away)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
      window.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', away)
    }
  }, [asPage, menu])
  const nav = (id: string) => {
    open(false)
    go(id)
  }
  return (
    <header
      className={asPage ? 'inner' : phase}
      inert={phase === 'enter' || phase === 'exit'}
    >
      <div className="mast">
        <a
          aria-label="Chandan Kumar K, home"
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            nav('home')
          }}
        >
          <Mark />
        </a>
        <nav
          id="nav"
          className={menu ? 'opened' : ''}
          aria-label="Main navigation"
        >
          {links.map(([id, title]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={id === current ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault()
                nav(id)
              }}
            >
              {title}
              {current === id && (
                <motion.i layoutId="dot" transition={{ duration: 0.3 }} />
              )}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="square toggle"
            role="switch"
            aria-label="Dark mode"
            aria-checked={night}
            onClick={toggle}
            title={night ? 'Switch to day' : 'Switch to night'}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={Number(night)}
                initial={{ rotate: -80, scale: 0.5 }}
                animate={{ rotate: 0, scale: 1 }}
                exit={{ rotate: 80, scale: 0.5 }}
                transition={{ duration: 0.17 }}
              >
                {night ? <Sun /> : <Moon />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href={resume}
            className="resume"
            download="Chandan-Kumar-K-Resume.pdf"
            aria-label="Download résumé"
          >
            <span>Résumé</span>
            <Download />
          </a>
          <button
            id="toggle-menu"
            className="square burger"
            onClick={() => open(!menu)}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="nav"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function Gallery({
  active,
  set,
  phase,
}: {
  active: number
  set: (n: number) => void
  phase: Phase
}) {
  const ready = phase === 'work'
  const [demo, show] = useState<number | null>(null),
    [dir, turn] = useState(1)
  const [freeze, pause] = useState<boolean | null>(null)
  const reduce = useReducedMotion()
  const paused = freeze ?? !!reduce
  const n = order[active],
    p = projects[n]
  function select(i: number) {
    if (!ready) return
    turn(i > active ? 1 : -1)
    set((i + order.length) % order.length)
    const frame = document.getElementById('slide-window')!
    const bar = document.querySelector('header')!
    if (
      frame.getBoundingClientRect().top < bar.getBoundingClientRect().bottom
    ) {
      document
        .getElementById('projects')
        ?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
    }
  }
  return (
    <section
      className="wrap work"
      id="projects"
      tabIndex={-1}
      aria-label="Selected projects"
    >
      <div className="sectiontop">
        <h2>Selected work</h2>
        <div className="pager">
          <span>
            0{active + 1}
            <em> / 04</em>
          </span>
          <button
            className="round"
            aria-label="Previous project"
            onClick={() => select(active - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="round"
            aria-label="Next project"
            onClick={() => select(active + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="showcase">
        <div id="slide-window">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={p.id}
              custom={dir}
              variants={{
                incoming: (d: number) => ({
                  x: reduce ? 0 : d * 90 + '%',
                  opacity: 0,
                }),
                outgoing: (d: number) => ({
                  x: reduce ? 0 : -d * 42 + '%',
                  opacity: 0,
                }),
              }}
              initial="incoming"
              animate={{ x: '0%', opacity: 1 }}
              exit="outgoing"
              transition={{ duration: 0.65, ease }}
              className="photo"
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 35)
                  select(active + (info.offset.x > 0 ? -1 : 1))
              }}
              onTap={() => {
                if (ready) show(n)
              }}
            >
              <LiveScene
                index={n}
                paused={paused || demo !== null}
                active={phase !== 'home'}
              />
              <div className="photoLabel">
                <Play fill="currentColor" size={14} /> Try demo
              </div>
            </motion.div>
          </AnimatePresence>
          <button
            className="scene-control"
            onClick={() => pause(!paused)}
            aria-label={paused ? 'Play preview' : 'Pause preview'}
            title={paused ? 'Play preview' : 'Pause preview'}
          >
            {paused ? (
              <Play size={17} fill="currentColor" />
            ) : (
              <Pause size={17} fill="currentColor" />
            )}
          </button>
        </div>
        <div aria-live="polite" className="caption">
          <motion.div
            key={n}
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <div className="meta">
              <span />
              {captions[n]}
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="stack">
              {p.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="buttons">
              <button className="primary" onClick={() => show(n)}>
                <Play fill="currentColor" size={15} />
                Run demo
              </button>
              <a className="plain" href={home + '/' + p.repo} {...external}>
                <Github /> Source code
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="projectTabs" aria-label="Choose project">
        {order.map((index, i) => {
          const Symbol = symbols[index]
          return (
            <button
              key={index}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              <span
                aria-hidden="true"
                className={'project-icon icon-' + projects[index].id}
              >
                <Symbol size={21} />
              </span>
              <span>{projects[index].title}</span>
              {i === active && (
                <motion.i
                  layoutId="selection"
                  transition={{ duration: 0.45, ease }}
                />
              )}
            </button>
          )
        })}
      </div>
      <details className="more">
        <summary>
          More projects <small>08</small>
          <ChevronDown />
        </summary>
        <div className="extraGrid">
          {extras.map(({ name, description, slug, icon: Icon }) => (
            <a
              key={slug}
              href={
                slug.includes('/')
                  ? 'https://github.com/' + slug
                  : home + '/' + slug
              }
              {...external}
            >
              <Icon />
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <Github />
            </a>
          ))}
        </div>
      </details>
      {demo !== null && <Demo index={demo} close={() => show(null)} />}
    </section>
  )
}
function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 0.66, ease }}
    >
      {children}
    </motion.div>
  )
}
function OpenSource() {
  return (
    <section id="open-source" className="band" tabIndex={-1}>
      <div className="wrap">
        <Reveal>
          <div className="sectiontop">
            <h2>Open source</h2>
            <a
              {...external}
              href="https://github.com/pulls?q=is%3Apr+author%3AchandanKumar-k+is%3Amerged+is%3Apublic"
              className="plain"
            >
              <Github />
              All merged PRs
            </a>
          </div>
          <div className="papers">
            {prs.map(([repo, id, title, date]) => (
              <a
                {...external}
                key={id}
                href={'https://github.com/' + repo + '/pull/' + id}
                className="pr"
              >
                <span className="badge">
                  <GitMerge />
                </span>
                <div>
                  <small>
                    {repo} <b>#{id}</b>
                  </small>
                  <h3>{title}</h3>
                </div>
                <time>{date}</time>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
const skills = [
  {
    icon: Braces,
    label: 'Languages',
    items: 'C++, Python, SQL, C, TypeScript',
  },
  {
    icon: Layers,
    label: 'Frameworks & libraries',
    items: 'FastAPI, React, Next.js, scikit-learn',
  },
  {
    icon: Database,
    label: 'Databases',
    items: 'PostgreSQL, MySQL, MongoDB, SQLite',
  },
  { icon: Wrench, label: 'Tools', items: 'Git, Pytest, Playwright, Mininet' },
]
function About() {
  return (
    <section id="about" className="wrap band" tabIndex={-1}>
      <Reveal>
        <div className="apart">
          <div>
            <h2>About me</h2>
            <p>
              I’m Chandan Kumar K, a computer science student at PES
              University’s Electronic City campus in Bengaluru. I graduate in
              2028.
            </p>
            <p>
              Who gets the last seat when 50 people click at once? Could a
              driver a little farther away get everyone home sooner? I build
              backend systems and developer tools to test questions like these.
            </p>
            <p>
              Outside of code, you’ll find me playing table tennis or badminton.
            </p>
          </div>
          <div className="skills">
            {skills.map(({ label, items, icon: Icon }) => (
              <div key={label}>
                <Icon />
                <div>
                  <h3>{label}</h3>
                  <p>{items}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="award">
          <Trophy />
          <div>
            <div className="meta">2nd place · ₹50,000 team prize</div>
            <h3>HID Build Beyond Hackathon 2026</h3>
            <p>
              My team, FLOWSTATE, built SpoofGuard. Our kiosk uses three
              computer vision models to spot printed photos and video replays
              during identity checks.
            </p>
          </div>
        </div>
        <details id="certifications">
          <summary>
            <BookOpen />
            Certifications, workshops &amp; hackathons
            <ChevronDown />
          </summary>
          {trainings.map(([type, title, date]) => (
            <div key={title} className="training">
              <span>{type}</span>
              <p>{title}</p>
              <time>{date}</time>
            </div>
          ))}
          <BharatCertificate />
        </details>
      </Reveal>
    </section>
  )
}
function Contact({ go }: { go: Navigate }) {
  const [message, notify] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      notify('Copied')
    } catch {
      const r = document.createRange()
      r.selectNodeContents(document.getElementById('address')!)
      const s = window.getSelection()
      s?.removeAllRanges()
      s?.addRange(r)
      try {
        notify(
          document.execCommand('copy')
            ? 'Copied'
            : 'Address selected. Use Copy.',
        )
      } catch {
        notify('Address selected. Use Copy.')
      }
    }
    setTimeout(() => notify(''), 3000)
  }
  return (
    <footer id="contact" tabIndex={-1}>
      <div className="wrap">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p>I’m looking for software engineering internships for summer 2027.</p>
        <div className="address">
          <a id="address" href={'mailto:' + email}>
            {email}
          </a>
          <button onClick={copy} aria-label="Copy email address">
            {message === 'Copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <span className="copied" role="status">
          {message}
        </span>
        <div className="foot">
          <div className="social">
            <a href={home} {...external}>
              <Github />
              GitHub
            </a>
            <a href={linkedin} {...external}>
              <Linkedin />
              LinkedIn
            </a>
            <a href={'mailto:' + email}>
              <Mail />
              Email
            </a>
          </div>
          <button onClick={() => go('home')}>
            <RotateCcw />
            Replay entrance
          </button>
        </div>
      </div>
    </footer>
  )
}

function getAnchor() {
  const id = location.hash.slice(1)
  return links.some((l) => l[0] === id) ? id : 'home'
}
function App() {
  const [phase, change] = useState<Phase>(() =>
    getAnchor() === 'home' ? 'home' : 'work',
  )
  const [night, light] = useState(
    document.documentElement.classList.contains('dark'),
  )
  const [active, select] = useState(0)
  const current = useRef(phase)
  const reduce = useReducedMotion()
  const setPhase = (p: Phase) => {
    current.current = p
    change(p)
  }
  const toggle = () => {
    light(!night)
    document.documentElement.classList.toggle('dark', !night)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', night ? '#b3cce7' : '#09182a')
    try {
      localStorage.setItem('ck-horizon', night ? 'day' : 'night')
    } catch {}
  }
  const visit = (to: string, smooth = false) => {
    const dest = document.getElementById(to)
    dest?.focus({ preventScroll: true })
    dest?.scrollIntoView({ behavior: smooth && !reduce ? 'smooth' : 'instant' })
  }
  function finish(inside: boolean) {
    setPhase(inside ? 'work' : 'home')
    document.documentElement.style.removeProperty('--travel')
    requestAnimationFrame(() =>
      inside
        ? visit('projects')
        : document
            .querySelector<HTMLButtonElement>('.enterButton')
            ?.focus({ preventScroll: true }),
    )
  }
  function go(id: string, back = false) {
    const here = current.current
    if (!back && (here === 'enter' || here === 'exit')) return
    if (!back && getAnchor() !== id) history.pushState(null, '', '#' + id)
    if (id === 'home') {
      if (here === 'home') return
      window.scrollTo(0, 0)
      if (here === 'work' && !reduce) {
        document.documentElement.style.setProperty('--travel', '1')
        setPhase('exit')
      } else finish(false)
    } else if (here === 'home' && id === 'projects' && !reduce) {
      document.documentElement.style.setProperty('--travel', '0')
      setPhase('enter')
    } else {
      setPhase('work')
      requestAnimationFrame(() => visit(id, here === 'work'))
    }
  }
  useEffect(() => {
    const pop = () => go(getAnchor(), true)
    const first = getAnchor()
    if (first !== 'home') requestAnimationFrame(() => visit(first))
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [reduce])
  return (
    <MotionConfig reducedMotion="user">
      <Header phase={phase} go={go} toggle={toggle} night={night} />
      <Horizon
        phase={phase}
        night={night}
        enter={() => go('projects')}
        finish={finish}
        project={order[active]}
        email={email}
        linkedin={linkedin}
      />
      {(phase === 'enter' || phase === 'exit') && (
        <button
          className="skip-flight"
          onClick={() => finish(phase === 'enter')}
        >
          Skip animation
        </button>
      )}
      <main className={'inside ' + phase} inert={phase !== 'work'}>
        <Gallery active={active} set={select} phase={phase} />
        <OpenSource />
        <About />
        <Contact go={go} />
      </main>
    </MotionConfig>
  )
}
const root = createRoot(document.getElementById('root')!)
root.render(<App />)
if (import.meta.hot) import.meta.hot.dispose(() => root.unmount())
