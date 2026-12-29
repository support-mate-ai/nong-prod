import { useEffect } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import LegalText, { getHeadings, headingId } from '../components/LegalText.jsx'
import WaitlistProvider from '../components/WaitlistModal.jsx'
import { contact } from '../data/content.js'
import { legalHref, legalHub, legalPages } from '../data/legalPages.js'
import useHashScroll from '../hooks/useHashScroll.js'
import '../styles/legal.css'

const sources = import.meta.glob('../content/legal/*.md', { query: '?raw', import: 'default', eager: true })

function PolicyCards({ pages }) {
  return (
    <ul className="legal-cards">
      {pages.map((page) => (
        <li key={page.slug}>
          <a href={legalHref(page.slug)}>
            {page.part && <small>{page.part}</small>}
            <strong>{page.title}</strong>
            <span>{page.summary}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function Hub() {
  return (
    <div className="wrap legal-hub">
      <h2>Summary in simple words</h2>
      <ul className="legal-summary">
        <li><strong>NonG is a platform</strong> that connects customers, salon owners and service providers. The salon provides the service; NonG provides the technology and payment tools.</li>
        <li><strong>Your data is protected.</strong> We never sell it, and we never store your card number, CVV or UPI PIN.</li>
        <li><strong>Cancel early, get your money back.</strong> Refunds go to the original payment method in about 5-7 working days.</li>
        <li><strong>Salon subscriptions</strong> (₹299, ₹599, ₹1,099 per month) renew monthly and can be cancelled anytime; no pro-rata refunds for the month already started.</li>
        <li><strong>Questions?</strong> Call or WhatsApp <a href={contact.phoneHref}>{contact.phone}</a> or visit {contact.web}.</li>
      </ul>
      <h2>Legal &amp; Policy Pack</h2>
      <PolicyCards pages={legalPages.filter((page) => page.part)} />
      <h2>More policies</h2>
      <PolicyCards pages={legalPages.filter((page) => !page.part)} />
    </div>
  )
}

function Policy({ page }) {
  const source = sources[`../content/legal/${page.slug}.md`]
  return (
    <div className="wrap legal-layout">
      <aside className="legal-toc">
        <details open={window.matchMedia('(min-width: 901px)').matches}>
          <summary>On this page</summary>
          <ul>
            {getHeadings(source).map((heading) => (
              <li key={heading}><a href={`#${headingId(heading)}`}>{heading}</a></li>
            ))}
          </ul>
        </details>
        <a className="legal-all" href={legalHref(legalHub.slug)}>&larr; All policies</a>
      </aside>
      <article className="legal-body">
        <LegalText source={source} />
        <div className="legal-contact">
          <strong>Questions about this policy?</strong>
          <p>
            Call or WhatsApp <a href={contact.phoneHref}>{contact.phone}</a> or email{' '}
            <a href={contact.emailHref}>{contact.email}</a>. To escalate a complaint, see{' '}
            <a href={legalHref('contact-grievance')}>Contact &amp; Grievance Redressal</a>.
          </p>
        </div>
      </article>
    </div>
  )
}

export default function Legal({ slug }) {
  const page = legalPages.find((item) => item.slug === slug)
  const { title, summary, part, date } = page || legalHub

  useEffect(() => {
    document.title = `${title} | The NonG`
  }, [title])
  useHashScroll()

  return (
    <WaitlistProvider>
      <div className="safe-top-cover" aria-hidden="true" />
      <Header homePath="/" />
      <main className="legal">
        <div className="legal-hero">
          <div className="wrap">
            <span className="legal-part">{part || 'The NonG'}</span>
            <h1>{title}</h1>
            <p>{summary}</p>
            {date && <small>Effective date: {date} | Last updated: {date}</small>}
          </div>
        </div>
        {page ? <Policy page={page} /> : <Hub />}
      </main>
      <Footer />
    </WaitlistProvider>
  )
}
