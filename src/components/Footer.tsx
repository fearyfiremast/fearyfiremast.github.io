import PageTemplate from "../PageTemplate"

type FooterLink = {
  displayName: string,
  href: string,
  newTab?: boolean,
}

const FOOTER_LINKS: FooterLink[] = [
  {
    displayName: 'GitHub',
    href: 'https://github.com/fearyfiremast',
    newTab: true
  },
  {
    displayName: 'LinkedIn',
    href: 'https://www.linkedin.com/in/xander-smith-53879b294/',
    newTab: true
  },
  {
    displayName: 'Email',
    href: 'mailto:xws@sfu.ca'
  },
  {
    // TODO: Add the CV to public/cv.pdf
    displayName: 'CV',
    href: '/cv.pdf',
    newTab: true
  },
];

/**
 * Site wide footer containing external links. Coloured with the primary / secondary
 * variables so that it follows the page when their values change.
 * @returns
 */
const Footer = () => {
  return (
    <footer className="w-full mt-10 border-t-8 border-white bg-secondary text-white transition-colors duration-200">
      <PageTemplate className="flex max-md:flex-col md:justify-between md:min-h-42">
        <h2 className="text-4xl font-bold max-md:pt-6 md:h-26 md:flex md:items-center">
          Links
        </h2>
        <ul className="flex max-md:-mx-3 max-md:flex-wrap">
          {FOOTER_LINKS.map((item) =>
            <li key={item.displayName}>
              <a
                href={item.href}
                target={item.newTab ? '_blank' : undefined}
                rel={item.newTab ? 'noopener noreferrer' : undefined}
                className="flex items-center h-16 px-3 text-lg font-bold md:h-26 md:px-4 md:text-2xl transition-colors duration-200 hover:bg-primary focus-visible:bg-primary"
              >
                {item.displayName}
              </a>
            </li>
          )}
        </ul>
      </PageTemplate>
    </footer>
  )
}

export default Footer
