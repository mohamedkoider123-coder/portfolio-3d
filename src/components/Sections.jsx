import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Blobs from './Blobs'
import Statement from './Statement'
import {
  skills,
  projects,
  moreBuilds,
  experience,
  education,
  certifications,
  profile,
} from '../data/content'
import { asset } from '../lib/asset'

gsap.registerPlugin(ScrollTrigger)

const ABOUT_TEXT =
  "I'm a Computer Science and AI student in Tanta. I build the React interface people use, and the Node and SQL behind it. Most of my work is a private ERP system I build with a small team, plus side projects that pull live APIs."

const SKILL_CARDS = ['proj-freshcart.jpg', 'proj-erp.jpg', 'proj-florax.jpg', 'proj-weather.jpg']

function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="shead" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="shead__title">{title}</h2>
      {sub ? <p className="shead__sub">{sub}</p> : null}
    </div>
  )
}

export function About() {
  return (
    <section className="section about sec--dark" id="about" data-nav="dark">
      <Blobs tone="dark" seed={1} />
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          About
        </p>
        <Statement text={ABOUT_TEXT} />

        <dl className="facts" data-reveal>
          <div>
            <dt>Studied</dt>
            <dd>Computer Science &amp; AI, Menofia National University</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>Arabic (native), English (fluent)</dd>
          </div>
          <div>
            <dt>Looking for</dt>
            <dd>Front-end roles and internships</dd>
          </div>
        </dl>

        <div className="about__actions" data-reveal>
          <a className="pill pill--light" href="#contact">
            Get in touch
          </a>
          <a className="pill pill--outline" href="#work">
            See my work
          </a>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="section skills sec--dark" id="skills" data-nav="dark">
      <Blobs tone="dark" seed={4} />
      <div className="wrap">
        <SectionHead eyebrow="Skills" title="What I work with" sub={skills.sub} />

        <div className="skrows">
          {skills.groups.map((g, i) => (
            <div className="skrow" key={g.title} data-reveal>
              <div className="skrow__left">
                <span className="skrow__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{g.title}</h3>
                <p className="skrow__note">{g.note}</p>
                <ul className="chips">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {g.seenIn ? (
                  <p className="skrow__seen">
                    See it in <a href="#work">{g.seenIn}</a>
                  </p>
                ) : null}
              </div>
              <div className="skrow__right">
                <div className="skrow__card">
                  <img src={asset(`img/${SKILL_CARDS[i % SKILL_CARDS.length]}`)} alt="" loading="lazy" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  const wordRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const word = wordRef.current
    const list = listRef.current
    if (!word || !list) return undefined
    const tween = gsap.fromTo(
      word,
      { scale: 0.72, opacity: 0.2 },
      {
        scale: 1.06,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: list,
          start: 'top bottom',
          end: 'top 15%',
          scrub: 0.5,
        },
      }
    )
    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
    }
  }, [])

  return (
    <section className="section work sec--dark" id="work" data-nav="dark">
      <div className="work__wordwrap">
        <h2 className="work__word" ref={wordRef}>
          Work
        </h2>
      </div>

      <div className="wrap" ref={listRef}>
        <div className="work__list">
          {projects.items.map((p, i) => (
            <article className={`pcard pcard--${i}`} key={p.name} style={{ '--i': i }}>
              <div className="pcard__top">
                <div>
                  <h3 className="pcard__title">{p.name}</h3>
                  <p className="pcard__sub">{p.kicker}</p>
                </div>
                <span className="pcard__meta">{p.badge}</span>
              </div>

              <div className="pcard__body">
                <p className="pcard__copy">{p.copy}</p>
                <ul className="pcard__points">
                  {p.points.slice(0, 3).map((pt) => (
                    <li key={pt.slice(0, 18)}>{pt}</li>
                  ))}
                </ul>
                <div className="pcard__stack">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <div className="pcard__actions">
                  {p.links ? (
                    p.links.map((l) => (
                      <a key={l.href} className="pill pill--light pill--sm" href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </a>
                    ))
                  ) : null}
                  <span className="pcard__state">{p.state}</span>
                </div>
              </div>

              <div className="pcard__media">
                <img src={asset(`img/${p.image}`)} alt={`${p.name} preview`} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MoreBuilds() {
  return (
    <section className="section more sec--paper" id="more" data-nav="light">
      <Blobs tone="light" seed={2} />
      <div className="wrap">
        <SectionHead eyebrow="More builds" title="Smaller things I shipped" />
        <div className="mrows">
          {moreBuilds.map((b) => (
            <article className="mrow" key={b.name} data-reveal>
              <h3 className="mrow__name">{b.name}</h3>
              <span className="mrow__kind">{b.kind}</span>
              {b.image ? (
                <span className="mrow__thumb">
                  <img src={asset(`img/${b.image}`)} alt="" loading="lazy" />
                </span>
              ) : (
                <span className="mrow__thumb" />
              )}
              <p className="mrow__body">{b.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="section education sec--paper" id="education" data-nav="light">
      <Blobs tone="light" seed={5} />
      <div className="wrap">
        <SectionHead eyebrow="Education" title="Where I studied" sub={education.sub} />

        <div className="edugrid">
          {education.items.map((item) => (
            <article className="edu__card" key={item.title} data-reveal>
              <p className="edu__tag">{item.tag}</p>
              <h3>{item.title}</h3>
              <p className="edu__text">{item.body}</p>
              <dl className="edu__specs">
                {item.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="expgrid">
          {experience.items.map((item) => (
            <article className="exp__card" key={item.role} data-reveal>
              <div className="exp__logo">
                <img src={asset(`img/${item.logo}`)} alt="" loading="lazy" />
              </div>
              <div>
                <p className="edu__tag">{item.tag}</p>
                <h3>{item.role}</h3>
                <p className="edu__text">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Certifications() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="section certs-sec sec--paper" id="certs" data-nav="light">
      <Blobs tone="light" seed={0} />
      <div className="wrap">
        <SectionHead eyebrow="Certificates" title="Proof, on paper" sub={certifications.sub} />
        <div className="certs">
          {certifications.items.map((c) => (
            <button className="cert" key={c.title} type="button" onClick={() => setOpen(c)} data-reveal>
              <div className="cert__media">
                <img src={asset(`img/${c.image}`)} alt={`${c.title} certificate`} loading="lazy" />
              </div>
              <div className="cert__body">
                <span className="cert__issuer">{c.issuer}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="cert__meta">
                  {c.meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open ? (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <img src={asset(`img/${open.image}`)} alt={`${open.title} certificate`} />
            <div className="lightbox__bar">
              <div>
                <strong>{open.title}</strong>
                <span>{open.issuer}</span>
              </div>
              <button type="button" onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

const WA_NUMBER = '201208285876'

const Icon = ({ name }) => {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true }
  if (name === 'mail') {
    return (
      <svg {...common}>
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="m3.5 7 8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }
  if (name === 'github') {
    return (
      <svg {...common}>
        <path
          d="M12 2.6a9.4 9.4 0 0 0-3 18.3c.5.1.7-.2.7-.5v-1.7c-2.6.6-3.2-1.2-3.2-1.2-.4-1-1-1.3-1-1.3-.9-.6 0-.6 0-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.7-1.4-2.1-.2-4.3-1-4.3-4.6 0-1 .4-1.8 1-2.5-.1-.2-.4-1.2.1-2.4 0 0 .8-.3 2.6 1a9 9 0 0 1 4.7 0c1.8-1.3 2.6-1 2.6-1 .5 1.2.2 2.2.1 2.4.6.7 1 1.5 1 2.5 0 3.6-2.2 4.4-4.3 4.6.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A9.4 9.4 0 0 0 12 2.6Z"
          fill="currentColor"
        />
      </svg>
    )
  }
  if (name === 'linkedin') {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7.5 10.5V17M7.5 7.6v.1M11.5 17v-3.6c0-1.4.8-2.2 2-2.2s1.9.8 1.9 2.2V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }
  if (name === 'whatsapp') {
    return (
      <svg {...common}>
        <path
          d="M12 3.2a8.7 8.7 0 0 0-7.4 13.3L3.4 20.8l4.4-1.2A8.7 8.7 0 1 0 12 3.2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9 8.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.5.6c-.1.2-.2.3 0 .6.3.5.9 1.2 1.7 1.5.3.1.4.1.6-.1l.5-.6c.2-.2.3-.2.5-.1l1.4.7c.2.1.3.2.3.4 0 .9-.7 1.7-1.7 1.8-2.6.2-5.9-2.7-6-5.5 0-.4 0-.8.1-1.1Z" fill="currentColor" />
      </svg>
    )
  }
  return null
}

export function StartProject() {
  const [form, setForm] = useState({ name: '', email: '', note: '', kind: 'a website', when: 'within a month' })
  const [copied, setCopied] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const message = () => {
    const lines = [
      `Hi Mohamed, I'm ${form.name || '[your name]'}.`,
      `I need ${form.kind} ${form.when}.`,
      form.email ? `You can reach me at ${form.email}.` : '',
      form.note ? `\n${form.note}` : '',
    ]
    return lines.filter(Boolean).join(' ')
  }

  const sendWhatsApp = () => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message())}`, '_blank', 'noreferrer')
  }

  const sendMail = () => {
    const subject = encodeURIComponent(`Project enquiry from ${form.name || 'a visitor'}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(message())}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (e) {
      setCopied(false)
    }
  }

  return (
    <section className="section start sec--dark" id="contact" data-nav="dark">
      <div className="wrap">
        <div className="start__card" data-reveal>
          <Blobs tone="crimson" seed={2} />
          <div className="start__grid">
            <div>
              <h2 className="start__title">Start a project</h2>

              <p className="start__sentence">
                <span className="line">
                  Hi Mohamed, I&rsquo;m{' '}
                  <input
                    value={form.name}
                    onChange={update('name')}
                    placeholder="your name"
                    aria-label="Your name"
                  />
                  .
                </span>
                <span className="line">
                  I need{' '}
                  <select value={form.kind} onChange={update('kind')} aria-label="What you need">
                    <option>a website</option>
                    <option>a React app</option>
                    <option>a landing page</option>
                    <option>a front-end fix</option>
                  </select>{' '}
                  <select value={form.when} onChange={update('when')} aria-label="When">
                    <option>within a month</option>
                    <option>in the next three months</option>
                    <option>as soon as possible</option>
                    <option>no deadline yet</option>
                  </select>
                  ,
                </span>
                <span className="line">
                  and you can reach me at{' '}
                  <input
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@email.com"
                    aria-label="Your email"
                    type="email"
                  />
                  .
                </span>
              </p>

              <div className="start__form">
                <label>
                  <span>Your name</span>
                  <input value={form.name} onChange={update('name')} placeholder="your name" aria-label="Your name" />
                </label>
                <label>
                  <span>What you need</span>
                  <select value={form.kind} onChange={update('kind')} aria-label="What you need">
                    <option>a website</option>
                    <option>a React app</option>
                    <option>a landing page</option>
                    <option>a front-end fix</option>
                  </select>
                </label>
                <label>
                  <span>When</span>
                  <select value={form.when} onChange={update('when')} aria-label="When">
                    <option>within a month</option>
                    <option>in the next three months</option>
                    <option>as soon as possible</option>
                    <option>no deadline yet</option>
                  </select>
                </label>
                <label>
                  <span>Your email</span>
                  <input value={form.email} onChange={update('email')} placeholder="you@email.com" aria-label="Your email" type="email" />
                </label>
              </div>

              <textarea
                className="start__more"
                rows={3}
                value={form.note}
                onChange={update('note')}
                placeholder="Anything else I should know (optional)"
              />

              <div className="start__actions">
                <button className="pill pill--light" type="button" onClick={sendWhatsApp}>
                  <Icon name="whatsapp" />
                  <span className="pill__label">Send on WhatsApp</span>
                </button>
                <button className="pill pill--outline" type="button" onClick={sendMail}>
                  Send by email
                </button>
              </div>

              <p className="start__note">
                Your message opens in WhatsApp or your mail app, ready to send. This site keeps nothing.
              </p>
            </div>

            <div className="start__side">
              <h4>Reach me directly</h4>
              <a className="clink" href={`mailto:${profile.email}`}>
                <span className="clink__label">
                  <Icon name="mail" /> Email
                </span>
                <span className="clink__value">{profile.email}</span>
              </a>
              <a className="clink" href={profile.github} target="_blank" rel="noreferrer">
                <span className="clink__label">
                  <Icon name="github" /> GitHub
                </span>
                <span className="clink__value">@mohamedkoider123-coder</span>
              </a>
              <a className="clink" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="clink__label">
                  <Icon name="linkedin" /> LinkedIn
                </span>
                <span className="clink__value">Mohamed Khodair</span>
              </a>
              <a className="clink" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer">
                <span className="clink__label">
                  <Icon name="whatsapp" /> WhatsApp
                </span>
                <span className="clink__value">{profile.phone}</span>
              </a>
              <button className="pill pill--outline pill--sm" type="button" onClick={copyEmail} style={{ marginTop: 18 }}>
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer" data-nav="dark">
      <Blobs tone="dark" seed={3} />
      <div className="wrap footer__inner">
        <div className="footer__row">
          <span>
            Mohamed Khodeir, {profile.location}
          </span>
          <div className="footer__links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#work">Work</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
      <div className="footer__name" aria-hidden="true">
        <span>Mohamed</span>
        <span>Khodeir</span>
      </div>
    </footer>
  )
}
