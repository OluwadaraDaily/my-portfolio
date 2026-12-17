import GitHub from '../components/icons/GitHub.vue'
import FrontEndMentor from '../components/icons/FrontEndMentor.vue'
import LinkedIn from '../components/icons/LinkedIn.vue'
import XLogo from '../components/icons/XLogo.vue'

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/OluwadaraDaily', icon: GitHub },
  {
    label: 'Frontend Mentor',
    href: 'https://www.frontendmentor.io/profile/OluwadaraDaily',
    icon: FrontEndMentor
  },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oluwadara-oloye', icon: LinkedIn },
  { label: 'X', href: 'https://x.com/OluwadaraDaily', icon: XLogo }
]

// The CV is a Google Doc shared as "anyone with the link", so the site always serves the latest edit.
export const cv = {
  view: 'https://docs.google.com/document/d/1XlGCFaDKG5E6dxOmmIGZ3puypCe7dxMzxZ1BaAc2z3o/preview',
  download:
    'https://docs.google.com/document/d/1XlGCFaDKG5E6dxOmmIGZ3puypCe7dxMzxZ1BaAc2z3o/export?format=pdf'
}
