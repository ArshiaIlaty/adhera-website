import { Brain } from "lucide-react"

type FooterLink = {
  label: string
  href: string
}

type FooterGroup = {
  title: string
  links: FooterLink[]
}

const SCHOLAR_URL = "https://scholar.google.com/citations?user=IsR-aEMAAAAJ&hl=en"
const DEMO_BOOKING_URL = "https://calendar.app.google/xqZYidPPYoDsK6eM9"

const footerGroups: FooterGroup[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "https://arshiailaty.github.io/" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "TrialPulse overview", href: "#methodology" },
      { label: "Blog", href: "#" },
      { label: "Publications", href: SCHOLAR_URL },
      { label: "Fact sheet", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Security", href: "#" },
      { label: "Accessibility", href: "#" },
      { label: "Cookie preferences", href: "#" },
    ],
  },
]

const profileLinks: FooterLink[] = [
  { label: "Website", href: "https://arshiailaty.github.io/" },
  { label: "GitHub", href: "https://github.com/ArshiaIlaty" },
  { label: "LinkedIn", href: "https://linkedin.com/in/arshia-ilaty/" },
  { label: "X", href: "https://x.com/arshiailaty" },
  { label: "Google Scholar", href: SCHOLAR_URL },
  { label: "ORCID", href: "https://orcid.org/0009-0006-7852-5060" },
]

const linkClassName =
  "text-gray-400 hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"

function isExternal(href: string) {
  return href.startsWith("http")
}

function FooterAnchor({ link, className = linkClassName }: { link: FooterLink; className?: string }) {
  const externalProps = isExternal(link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {}

  return (
    <a href={link.href} className={className} {...externalProps}>
      {link.label}
    </a>
  )
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="md:col-span-2 lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-cyan-400" aria-hidden="true" />
              <span className="font-heading font-bold text-xl">ClinicalAI Research</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Research by Arshia Ilaty. Advancing healthcare through explainable AI.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Profiles and research links">
              {profileLinks.map((link) => (
                <li key={link.label}>
                  <FooterAnchor link={link} />
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="contents">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-heading font-semibold text-white mb-4">{group.title}</h3>
                <ul className="space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <FooterAnchor link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="font-heading font-semibold text-white mb-4">Get started</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <FooterAnchor
                    link={{ label: "Book a demo", href: DEMO_BOOKING_URL }}
                    className="inline-flex items-center rounded-md bg-cyan-700 px-4 py-2 font-semibold text-white hover:bg-cyan-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
                  />
                </li>
                <li>
                  <FooterAnchor link={{ label: "Watch the demos", href: "#" }} />
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-400">
          <p>{`© ${currentYear} Arshia Ilaty. Clinical AI Research Project.`}</p>
          <p>ORCID 0009-0006-7852-5060</p>
        </div>
      </div>
    </footer>
  )
}
