import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

const features = [
  {
    icon: 'AI',
    title: 'Real-time transcription',
    text: 'Capture every word with speaker-aware notes and searchable transcripts.',
    tone: 'bg-teal/10',
  },
  {
    icon: 'OK',
    title: 'Smart action extraction',
    text: 'MeetFlow spots tasks, owners, and deadlines so no follow-up slips through.',
    tone: 'bg-coral/10',
  },
  {
    icon: '->',
    title: 'Instant summaries',
    text: 'Send concise recaps to Slack, email, or your project tracker in one click.',
    tone: 'bg-ink/10',
  },
  {
    icon: 'TC',
    title: 'Topic intelligence',
    text: 'Automatically tags discussions by project, customer, and urgency for easy review.',
    tone: 'bg-slate-100',
  },
  {
    icon: 'CM',
    title: 'Meeting templates',
    text: 'Use tailored formats for sales calls, standups, interviews, and customer reviews.',
    tone: 'bg-teal/10',
  },
  {
    icon: 'PR',
    title: 'Private by design',
    text: 'Enterprise-grade permissions and controls keep sensitive conversations protected.',
    tone: 'bg-coral/10',
  },
]

const steps = [
  {
    number: '1',
    tone: 'bg-ink',
    title: 'Connect calendar and workspace',
    text: 'Sync Google Calendar, Zoom, Slack, or Teams in a few clicks.',
  },
  {
    number: '2',
    tone: 'bg-teal',
    title: 'Let MeetFlow listen and organize',
    text: 'It identifies decisions, tasks, blockers, and owners while the meeting is happening.',
  },
  {
    number: '3',
    tone: 'bg-coral',
    title: 'Review and share outcomes instantly',
    text: 'Approve the digest, then ship it to the right people without extra formatting work.',
  },
]

const plans = [
  {
    name: 'Starter',
    price: '$12',
    description: 'For individuals who want better notes and follow-ups.',
    features: ['Unlimited transcripts', 'Summary exports', 'Basic integrations'],
    cta: 'Choose Starter',
    featured: false,
  },
  {
    name: 'Team',
    price: '$24',
    description: 'For growing teams that need structured collaboration and automation.',
    features: ['Everything in Starter', 'Shared team workspace', 'Slack and Jira sync', 'Priority support'],
    cta: 'Choose Team',
    featured: true,
  },
  {
    name: 'Business',
    price: '$48',
    description: 'For companies that need advanced controls and governance.',
    features: ['Advanced permissions', 'Custom workflows', 'Analytics dashboard'],
    cta: 'Contact sales',
    featured: false,
  },
]

const testimonials = [
  {
    initials: 'AR',
    name: 'Ava Ramirez',
    role: 'Head of Product, Northstar',
    quote:
      'MeetFlow cut our meeting follow-up time in half. The summaries are crisp and the action items are always on point.',
    tone: 'text-teal',
  },
  {
    initials: 'JL',
    name: 'Jordan Lee',
    role: 'Engineering Lead, PulseStack',
    quote:
      'Our standups finally produce something useful. Everyone leaves with clear tasks and fewer forgotten decisions.',
    tone: 'text-coral',
  },
  {
    initials: 'MK',
    name: 'Mina Kapoor',
    role: 'Ops Director, Brightlane',
    quote:
      'We use it for sales calls, client check-ins, and retros. It feels like an extra ops teammate on every call.',
    tone: 'text-slate',
  },
]

const faqs = [
  {
    question: 'Does MeetFlow join meetings automatically?',
    answer: 'Yes. You can let MeetFlow auto-join scheduled meetings or start it manually for ad hoc sessions.',
  },
  {
    question: 'Can we control what gets shared?',
    answer: 'Absolutely. You choose which summaries, action items, and transcripts are shared and with whom.',
  },
  {
    question: 'Which tools does it integrate with?',
    answer:
      'MeetFlow is designed to work with common meeting, chat, and task tools like Zoom, Google Calendar, Slack, and Jira.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes. Every plan starts with a free trial so your team can test the workflow before committing.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    })
  }, [])

  const year = new Date().getFullYear()

  return (
    <div className="grid-noise min-h-screen bg-sand text-ink">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-sand/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 font-extrabold tracking-tight text-ink">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-sm text-white shadow-lg shadow-slate-900/10">
              MF
            </span>
            <span>MeetFlow</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate md:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Start free
            </a>
            <button
              type="button"
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-ink md:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              Menu
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-slate-200 bg-white/95 px-4 py-4 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl px-3 py-3 text-sm font-semibold text-slate transition hover:bg-slate-100 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-teal/20 blur-3xl" />
            <div className="absolute right-0 top-32 h-64 w-64 rounded-full bg-coral/15 blur-3xl" />
          </div>

          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
            <div className="flex flex-col justify-center" data-aos="fade-up">
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-teal/20 bg-white/80 px-4 py-2 text-sm font-semibold text-teal shadow-sm">
                <span className="h-2 w-2 rounded-full bg-teal" />
                AI meeting assistant for faster follow-through
              </div>
              <h1 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Turn every meeting into clear actions in seconds.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate">
                MeetFlow listens, summarizes, and assigns next steps automatically so your team can stay focused on the conversation instead of the note-taking.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-4 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Get started free
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-7 py-4 text-sm font-bold text-ink transition hover:border-slate-400 hover:bg-white"
                >
                  See how it works
                </a>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                <div className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200/70">
                  <div className="text-2xl font-extrabold text-ink">10x</div>
                  <div className="mt-1 text-sm text-slate">Faster follow-ups</div>
                </div>
                <div className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200/70">
                  <div className="text-2xl font-extrabold text-ink">98%</div>
                  <div className="mt-1 text-sm text-slate">Action accuracy</div>
                </div>
                <div className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200/70">
                  <div className="text-2xl font-extrabold text-ink">24/7</div>
                  <div className="mt-1 text-sm text-slate">Always on capture</div>
                </div>
              </div>
            </div>

            <div className="relative" data-aos="fade-left" data-aos-delay="120">
              <div className="absolute -left-8 top-12 hidden h-24 w-24 rounded-full bg-coral/15 blur-3xl lg:block" />
              <div className="glass ring-gradient relative overflow-hidden rounded-[2rem] p-5 shadow-2xl shadow-slate-900/5">
                <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate">Live meeting digest</p>
                    <h2 className="mt-1 text-lg font-extrabold text-ink">Product sync, 09:30 AM</h2>
                  </div>
                  <div className="rounded-full bg-teal/10 px-3 py-1 text-xs font-bold text-teal">Recording</div>
                </div>
                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl bg-ink p-4 text-white shadow-lg">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">Summary</p>
                    <p className="mt-2 text-sm leading-7 text-slate-100">
                      Team aligned on Q3 launch scope, design review deadline, and customer feedback loop ownership.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                      <p className="text-sm font-bold text-ink">Next actions</p>
                      <ul className="mt-3 space-y-3 text-sm text-slate">
                        <li className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-teal" />
                          Finalize pricing page draft by Friday
                        </li>
                        <li className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-coral" />
                          Send onboarding notes to sales
                        </li>
                      </ul>
                    </div>
                    <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                      <p className="text-sm font-bold text-ink">Detected topics</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate">Launch</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate">Pricing</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate">Customer feedback</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate">Design</span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-ink">Assigned follow-ups</p>
                      <p className="text-xs font-semibold text-teal">Auto-synced to Slack</p>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl bg-teal/10 p-3 text-sm font-semibold text-ink">Mia - design mockups</div>
                      <div className="rounded-2xl bg-coral/10 p-3 text-sm font-semibold text-ink">Noah - customer recap</div>
                      <div className="rounded-2xl bg-slate-100 p-3 text-sm font-semibold text-ink">Ava - launch checklist</div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute -bottom-6 -left-6 hidden rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 lg:block"
                data-aos="fade-up"
                data-aos-delay="260"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate">Accuracy</p>
                <p className="mt-1 text-2xl font-black text-ink">93%</p>
                <p className="text-sm text-slate">Action items matched to speakers</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-teal">Features</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Everything you need to make meetings actually useful.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="glass rounded-[1.75rem] p-6 shadow-sm"
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.tone} text-xl`}>
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-ink">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div data-aos="fade-right">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-coral">How it works</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                A simple flow that keeps your team moving.
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-slate">
                Connect MeetFlow once, run your meetings as usual, and let the assistant convert conversations into structured output you can trust.
              </p>
            </div>
            <div className="space-y-4" data-aos="fade-left">
              {steps.map((step) => (
                <div key={step.number} className="glass rounded-[1.5rem] p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${step.tone} text-sm font-black text-white`}
                    >
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-ink">{step.title}</h3>
                      <p className="mt-2 leading-7 text-slate">{step.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-teal">Pricing</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Start small and scale with your team.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <article
                key={plan.name}
                className={`glass rounded-[1.75rem] p-7 shadow-sm ${plan.featured ? 'ring-gradient shadow-2xl shadow-slate-900/10' : ''}`}
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                {plan.featured ? (
                  <div className="inline-flex rounded-full bg-teal/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-teal">
                    Most popular
                  </div>
                ) : null}
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-slate">{plan.name}</p>
                <div className="mt-4 flex items-end gap-2">
                  <span className="text-4xl font-black text-ink">{plan.price}</span>
                  <span className="pb-1 text-sm font-semibold text-slate">/ seat / mo</span>
                </div>
                <p className="mt-3 leading-7 text-slate">{plan.description}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate">
                  {plan.features.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`mt-7 inline-flex w-full justify-center rounded-full px-5 py-3 text-sm font-bold transition ${
                    plan.featured ? 'bg-ink text-white hover:bg-slate-800' : 'border border-slate-300 bg-white text-ink hover:border-slate-400'
                  }`}
                >
                  {plan.cta}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="glass rounded-[1.75rem] p-7 shadow-sm"
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                <p className={`text-sm font-bold uppercase tracking-[0.2em] ${item.tone}`}>Testimonial</p>
                <p className="mt-4 text-lg leading-8 text-ink">{`"${item.quote}"`}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold text-white ${
                      index === 0 ? 'bg-ink' : index === 1 ? 'bg-teal' : 'bg-coral'
                    }`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-bold text-ink">{item.name}</p>
                    <p className="text-sm text-slate">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center" data-aos="fade-up">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-slate">FAQ</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Quick answers before you get started.
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="glass rounded-[1.5rem] p-5 shadow-sm" data-aos="fade-up" data-aos-delay={index * 80}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-lg font-bold text-ink">
                  {faq.question}
                  <span className="text-slate">+</span>
                </summary>
                <p className="mt-4 leading-7 text-slate">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3 font-extrabold text-ink">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-sm text-white">MF</span>
              MeetFlow
            </div>
            <p className="mt-4 max-w-sm leading-7 text-slate">
              AI-powered meeting assistant that turns conversations into clarity, actions, and momentum.
            </p>
          </div>
          <div className="grid gap-3 text-sm font-semibold text-slate">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-ink">
                {item.label}
              </a>
            ))}
          </div>
          <div className="text-sm text-slate lg:text-right">
            <p className="font-semibold text-ink">Stay in the loop</p>
            <p className="mt-2">hello@meetflow.ai</p>
            <p className="mt-6">&copy; {year} MeetFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
