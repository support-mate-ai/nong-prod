import { contact } from './content.js'

// Shown on /contact-grievance/. Rows with a null value are hidden from visitors:
// fill them in with the final business details before the app launches.
export const businessDetails = [
  { label: 'Business name', value: 'The NonG' },
  { label: 'Legal entity name', value: null },
  { label: 'Founder', value: 'Suraj Gaikwad' },
  { label: 'Grievance Officer', value: null },
  { label: 'Phone / WhatsApp', value: `${contact.phone} (Mon-Sat)`, href: contact.phoneHref },
  { label: 'E-mail', value: contact.email, href: contact.emailHref },
  { label: 'Website', value: contact.web, href: contact.webHref },
  { label: 'Address', value: 'Pune, Maharashtra, India' }, // replace with the full registered address
  { label: 'GSTIN / CIN / Udyam', value: null },
]
