import { contact, navLinks } from '../data/content.js'
import { images } from '../data/images.js'
import { legalGroups, legalHref, legalHub, legalPages } from '../data/legalPages.js'

const columns = [
  { title: 'Explore', links: navLinks.map(({ href, label }) => ({ href: `/${href}`, label })) },
  ...legalGroups.map(({ id, title }) => ({
    title,
    links: legalPages
      .filter((page) => page.group === id)
      .map((page) => ({ href: legalHref(page.slug), label: page.title })),
  })),
]

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-main">
        <div className="footer-brand">
          <a className="brand" href="/">
            <img src={images.logo} alt="" />
            <span>THE NONG<small>No wait. No let.</small></span>
          </a>
          <p>Live tokens and simple salon management for customers, salon owners and crew.</p>
          <address>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={contact.emailHref}>{contact.email}</a>
            <span>Pune, Maharashtra, India</span>
          </address>
        </div>
        {columns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <span>&copy; {new Date().getFullYear()} The NonG. All rights reserved.</span>
        <a href={legalHref(legalHub.slug)}>All legal &amp; policies</a>
      </div>
    </footer>
  )
}
