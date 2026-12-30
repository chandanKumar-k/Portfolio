import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sun,
  Moon,
  Menu,
  X,
  Download,
  Play,
  GitMerge,
  GraduationCap,
  Trophy,
  ZoomIn,
  ChevronDown,
  Check,
  Copy,
  Folder,
  GitPullRequest,
  UserRound,
  Boxes,
  Braces,
  Database,
  Terminal,
  MessagesSquare,
  BookOpen,
  Headphones,
  FileText,
  GitBranch,
  BarChart3,
  Network,
  Kanban,
} from 'lucide-react'
import { projects, Demo, home } from './demos'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import './panels.css'

const email = 'chandankumark1872006@gmail.com',
  linkedin = 'https://www.linkedin.com/in/chandan-kumar-k-428170383/'
const links = [
  ['home', 'Home'],
  ['projects', 'Projects'],
  ['open-source', 'Open Source'],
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
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Chandan Kumar K home">
      <img src="./mark.svg" width="36" height="32" alt="" />
      Chandan Kumar K<span>.</span>
    </a>
  )
}
function Header() {
  const [light, setLight] = useState(
    document.documentElement.classList.contains('light'),
  )
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState('home')
  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.33
      const chosen = links
        .filter(
          ([id]) =>
            document.getElementById(id)!.getBoundingClientRect().top <=
            threshold,
        )
        .at(-1)
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 8
          ? 'contact'
          : chosen?.[0] || 'home',
      )
    }
    update()
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu) {
        setMenu(false)
        document.getElementById('navbutton')?.focus()
      }
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', close)
    }
  }, [menu])
  function switchMode() {
    const next = !light
    setLight(next)
    document.documentElement.classList.toggle('light', next)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#fafaff' : '#090b12')
    try {
      localStorage.setItem('ck-mode', next ? 'light' : 'dark')
    } catch {}
  }
  return (
    <header>
      <div
        className="wrap nav"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setMenu(false)
        }}
      >
        <Brand />
        <nav id="mainnav" className={menu ? 'open' : ''} aria-label="Main">
          {links.map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? 'location' : undefined}
              href={'#' + id}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            className="theme square"
            onClick={switchMode}
            aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' mode'}
            title={light ? 'Dark mode' : 'Light mode'}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <button
            id="navbutton"
            className="square"
            onClick={() => setMenu(!menu)}
            aria-controls="mainnav"
            aria-expanded={menu}
            aria-label={menu ? 'Close menu' : 'Open menu'}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <button
          aria-label="Dismiss navigation"
          className="dismiss"
          onClick={() => setMenu(false)}
        />
      )}
    </header>
  )
}
function Social() {
  return (
    <div className="social">
      <a
        aria-label="GitHub"
        title="GitHub"
        href={home}
        target="_blank"
        rel="noreferrer"
      >
        <Github />
      </a>
      <a
        aria-label="LinkedIn"
        title="LinkedIn"
        href={linkedin}
        target="_blank"
        rel="noreferrer"
      >
        <Linkedin />
      </a>
      <a aria-label="Send email" title={email} href={'mailto:' + email}>
        <Mail />
      </a>
    </div>
  )
}
function Hero() {
  return (
    <section id="home" aria-label="Introduction">
      <div className="wrap hero">
        <motion.div
          className="intro"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="available">
            <i />
            Open to internships
          </span>
          <h1>
            Chandan Kumar K
            <span className="cursor" aria-hidden="true">
              _
            </span>
          </h1>
          <p className="role">Software Engineer</p>
          <p className="bio">
            I build backend systems and developer tools in <b>C++</b> and{' '}
            <b>Python</b>. I use machine learning to decide which tests to run
            first so developers can catch bugs sooner.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              <Folder />
              View projects
            </a>
            <a
              className="secondary"
              href="./Chandan-Kumar-K-Resume.pdf"
              download="Chandan-Kumar-K-Resume.pdf"
            >
              <Download />
              Résumé
            </a>
          </div>
          <div className="where">
            <Social />
            <span className="rule" />
            <span className="location">
              <MapPin />
              Bengaluru, India
            </span>
          </div>
        </motion.div>
        <div className="illustration">
          <div className="mesh" />
          <div aria-hidden="true" className="stars">
            {Array.from({ length: 44 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((13 + i * 61) % 101) + '%',
                  top: ((43 + i * i * 19 + i * 7) % 99) + '%',
                  animationDelay: -(i % 13) * 0.4 + 's',
                }}
              />
            ))}
          </div>
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="desk"
            src="./desk.webp"
            width="1536"
            height="1024"
            alt="Pixel art of a programmer’s desk, with two glowing screens, a warm lamp and a sleeping ginger cat."
          />
        </div>
      </div>
    </section>
  )
}
function Work() {
  const [demo, show] = useState<number | null>(null),
    [extra, expand] = useState(false)
  return (
    <section id="projects" className="blockSection wrap">
      <div className="sectionHead">
        <h2>
          <Folder />
          Selected projects
        </h2>
        <button
          className="plain"
          aria-expanded={extra}
          aria-controls="more"
          onClick={() => {
            expand(!extra)
            if (!extra)
              requestAnimationFrame(() =>
                document
                  .getElementById('more')
                  ?.scrollIntoView({ block: 'start' }),
              )
          }}
        >
          {extra ? 'Featured only' : 'All projects'}{' '}
          <span className="count">
            {extra ? projects.length : projects.length + extras.length}
          </span>
        </button>
      </div>
      <div className="workGrid">
        {projects.map((p, i) => (
          <article className="project" key={p.id} id={p.repo.toLowerCase()}>
            <button
              className="poster"
              onClick={() => show(i)}
              aria-label={'Try ' + p.title + ' demo'}
            >
              <img
                src={'./' + p.id + '.webp'}
                width="740"
                height="490"
                alt=""
                className={p.id}
                loading={i > 1 ? 'lazy' : 'eager'}
              />
              <span className="play">
                <Play size={15} fill="currentColor" />
                Try demo
              </span>
            </button>
            <div className="projectBody">
              <div className="flex justify-between items-center gap-2">
                <h3>
                  <button onClick={() => show(i)}>{p.title}</button>
                </h3>
                <a
                  className="repo"
                  title="View on GitHub"
                  aria-label={p.title + ' on GitHub'}
                  href={home + '/' + p.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github />
                </a>
              </div>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div hidden={!extra} id="more">
        <div className="sectionHead">
          <h3>More work</h3>
          <button
            className="plain"
            onClick={() => {
              expand(false)
              document.getElementById('projects')?.scrollIntoView()
            }}
          >
            Show less
          </button>
        </div>
        <div className="extras">
          {extras.map(({ name, description, slug, icon: Icon }) => (
            <a
              key={name}
              href={
                slug.includes('/')
                  ? 'https://github.com/' + slug
                  : home + '/' + slug
              }
              target="_blank"
              rel="noreferrer"
            >
              <Icon />
              <div>
                <h4>{name}</h4>
                <p>{description}</p>
              </div>
              <Github />
            </a>
          ))}
        </div>
      </div>
      {demo !== null && <Demo index={demo} close={() => show(null)} />}
    </section>
  )
}
function OpenSource() {
  return (
    <section id="open-source" className="wrap blockSection">
      <div className="sectionHead">
        <h2>
          <GitPullRequest />
          Open source
        </h2>
        <a
          href="https://github.com/pulls?q=is%3Apr+author%3AchandanKumar-k+is%3Amerged+is%3Apublic"
          target="_blank"
          rel="noreferrer"
          className="plain"
        >
          <Github />
          Merged PRs
        </a>
      </div>
      <div className="contributions">
        {prs.map(([repo, id, title, date]) => (
          <a
            className="contribution"
            key={id}
            href={'https://github.com/' + repo + '/pull/' + id}
            target="_blank"
            rel="noreferrer"
          >
            <div className="mergedIcon">
              <GitMerge />
            </div>
            <div className="pullInfo">
              <span>
                {repo} <em>#{id}</em>
              </span>
              <h3>{title}</h3>
            </div>
            <div className="pullDate">
              <span>Merged</span>
              <time>{date}</time>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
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

function About() {
  return (
    <section id="about" className="wrap blockSection">
      <div className="sectionHead">
        <h2>
          <UserRound />
          About me
        </h2>
      </div>
      <div className="two">
        <div className="aboutIntro">
          <p>
            I’m a third-year computer science student at PES University in
            Bengaluru. I like working on the parts of a system that decide what
            happens next.
          </p>
          <p>
            Which driver can reach you fastest? Who gets the last seat when 50
            people click at once? Those questions led me to graph algorithms,
            database transactions and the tests that tell me whether they work.
          </p>
          <div className="edu">
            <GraduationCap />
            <div>
              <h4>PES University</h4>
              <p>B.Tech in Computer Science and Engineering</p>
              <span>Electronic City Campus · Class of 2028</span>
            </div>
          </div>
        </div>
        <div className="skills">
          <h3>Technical skills</h3>
          {[
            {
              name: 'Languages',
              icon: Braces,
              skills: 'C++, Python, C, SQL, TypeScript',
            },
            {
              name: 'Frameworks & libraries',
              icon: Boxes,
              skills: 'FastAPI, React, Flask, Next.js, scikit-learn',
            },
            {
              name: 'Databases',
              icon: Database,
              skills: 'PostgreSQL, MySQL, MongoDB, SQLite',
            },
            {
              name: 'Tools & testing',
              icon: Terminal,
              skills: 'Git, Pytest, Playwright, Mininet',
            },
          ].map(({ name, icon: Icon, skills }) => (
            <div className="skill" key={name}>
              <Icon />
              <div>
                <b>{name}</b>
                <p>{skills}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="honors">
        <div className="award">
          <Trophy />
          <div>
            <div className="prize">2nd place · ₹50,000 team prize</div>
            <h3>HID Build Beyond Hackathon 2026</h3>
            <p>
              My team, FLOWSTATE, built SpoofGuard, an identity verification
              kiosk that uses three computer vision models to detect printed
              photos and replayed videos.
            </p>
          </div>
        </div>
        <details id="certifications">
          <summary>
            <BookOpen />
            <span>Certifications, workshops & hackathons</span>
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
      </div>
    </section>
  )
}
function Contact() {
  const [copied, notify] = useState('Copy email')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      notify('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('address')!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
      notify('Email selected. Copy with your device.')
    }
    window.setTimeout(() => notify('Copy email'), 3000)
  }
  return (
    <>
      <section className="wrap blockSection" id="contact">
        <div className="contactBody">
          <div>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>
              I’m open to software engineering internships and open source
              collaborations.
            </p>
          </div>
          <div>
            <div className="addressRow">
              <a href={'mailto:' + email} id="address">
                {email}
              </a>
              <button
                className="square"
                title="Copy email"
                aria-label="Copy email"
                onClick={copy}
              >
                {copied === 'Email copied' ? <Check /> : <Copy />}
              </button>
            </div>
            <span aria-live="polite" className="copyStatus">
              {copied === 'Copy email' ? '' : copied}
            </span>
          </div>
        </div>
      </section>
      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Chandan Kumar K</span>
          <Social />
        </div>
      </footer>
    </>
  )
}
function App() {
  useEffect(() => {
    // Handle links to individual portfolio entries after React mounts them.
    const target = document.getElementById(window.location.hash.slice(1))
    const group = target?.closest('details')
    if (group && group !== target) group.open = true
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <a href="#projects" className="skip">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <OpenSource />
        <About />
      </main>
      <Contact />
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
