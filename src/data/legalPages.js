// Titles, URLs and dates for every legal page. The text lives in src/content/legal/<slug>.md.
// Also imported by vite.config.js, so keep this file free of browser and Vite-only code.
const packDate = '16 December 2026'
const addedDate = '29 December 2026'

// Footer columns. Each page's `group` picks its column.
export const legalGroups = [
  { id: 'legal', title: 'Legal' },
  { id: 'using', title: 'Using NonG' },
  { id: 'support', title: 'Support' },
]

export const legalPages = [
  { slug: 'terms-of-service', group: 'legal', part: 'Part A', title: 'Terms of Service', summary: 'Rules for using the NonG app: Customers, Salon Owners and Service Providers', date: packDate },
  { slug: 'privacy-policy', group: 'legal', part: 'Part B', title: 'Privacy Policy', summary: 'What data we collect, how we use and protect it, and your rights', date: packDate },
  { slug: 'refund-policy', group: 'legal', part: 'Part C', title: 'Refund & Cancellation Policy', summary: 'Booking cancellations, failed payments, subscriptions and refund timelines', date: packDate },
  { slug: 'payment-rules', group: 'legal', part: 'Part D', title: 'Payment Gateway Rules', summary: 'Payment methods, settlement, KYC, chargebacks, auto-renewal and incentives', date: packDate },
  { slug: 'contact-grievance', group: 'support', part: 'Part E', title: 'Contact & Grievance Redressal', summary: 'How to reach us and escalate', date: packDate },
  { slug: 'cookie-policy', group: 'legal', title: 'Cookie Policy', summary: 'Cookies and third-party services used on our website', date: addedDate },
  { slug: 'waitlist-terms', group: 'using', title: 'Waitlist & Launch Offer Terms', summary: 'How the waitlist and 10% launch offer work', date: addedDate },
  { slug: 'service-delivery-policy', group: 'using', title: 'Shipping & Service Delivery Policy', summary: 'How bookings and subscriptions are delivered', date: addedDate },
  { slug: 'salon-partner-terms', group: 'using', title: 'Salon Partner Terms', summary: 'Listing, crew, customer data and settlement for salons', date: addedDate },
  { slug: 'community-guidelines', group: 'using', title: 'Community & Review Guidelines', summary: 'Fair queues, honest reviews and respectful behaviour', date: addedDate },
  { slug: 'data-deletion', group: 'support', title: 'Account & Data Deletion', summary: 'How to delete your account or waitlist details', date: addedDate },
  { slug: 'ip-policy', group: 'support', title: 'Copyright & Trademark Policy', summary: 'Using our brand and reporting infringement', date: addedDate },
  { slug: 'disclaimer', group: 'legal', title: 'Disclaimer', summary: 'Limits of the information and estimates we show', date: addedDate },
  { slug: 'accessibility', group: 'support', title: 'Accessibility Statement', summary: 'Our accessibility aims and how to report a problem', date: addedDate },
]

export const legalHub = {
  slug: 'legal',
  title: 'Legal & Policies',
  summary: 'The policies that apply to customers, salon owners and service providers on NonG',
}

export const legalHref = (slug) => `/${slug}/`
