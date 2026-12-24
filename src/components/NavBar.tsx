import { Link } from "react-router";

import PageTemplate from "../PageTemplate"

type NavItem = {
  displayName: string,
  dest: string,
}

const NAV_ITEMS: NavItem[] = [
  {
    displayName: 'Home',
    dest: '/'
  },
  {
    displayName: 'Projects',
    dest: '/writeups'
  },
  {
    // TODO: Scroll to the About section once it exists on the home page
    displayName: 'About',
    dest: '/#about'
  },
];

/**
 * Site wide navigation bar. Coloured with the primary / secondary variables so that it
 * follows the page when their values change.
 * @returns
 */
const NavBar = () => {
  return (
    <nav className="sticky top-0 z-20 bg-primary text-white transition-colors duration-200 shadow-[5px_6px_4px_rgba(0,0,0,0.25)]">
      <PageTemplate className="flex px-0!">
        {NAV_ITEMS.map((item) =>
          <Link
            key={item.displayName}
            to={item.dest}
            className="flex flex-1 items-center justify-center h-14 text-lg font-bold md:h-16 md:text-2xl bg-primary transition-colors duration-200 hover:bg-secondary focus-visible:bg-secondary"
          >
            {item.displayName}
          </Link>
        )}
      </PageTemplate>
    </nav>
  )
}

export default NavBar
