import { Link, useLocation } from 'react-router-dom'

function Header() {
  const { pathname } = useLocation()

  return (
    <header className="bg-[#173853] p-4 text-white">
      <nav className="flex justify-center gap-5 sm:gap-10" aria-label="Main navigation">
        <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
        <Link to="/about" aria-current={pathname === '/about' ? 'page' : undefined}>About</Link>
        <Link to="/work" aria-current={pathname === '/work' ? 'page' : undefined}>Work</Link>
        <Link to="/resume" aria-current={pathname === '/resume' ? 'page' : undefined}>Resume</Link>
      </nav>
    </header>
  )
}

export default Header
