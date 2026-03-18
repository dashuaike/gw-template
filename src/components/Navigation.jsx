import { NavLink } from 'react-router-dom'
import { routeConfig } from '../routes'
import ThemeControls from './ThemeControls'

export default function Navigation() {
  const navItems = routeConfig.filter((r) => r.meta.navLabel)

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-brand">
          <NavLink to="/">SSG Demo</NavLink>
        </div>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.meta.navLabel}
              </NavLink>
            </li>
          ))}
        </ul>
        <ThemeControls />
      </nav>
    </header>
  )
}
