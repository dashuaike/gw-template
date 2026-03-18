import Navigation from './Navigation'
import ThemeControls from './ThemeControls'
import { useThemeStore } from '../store/useThemeStore'

export default function Layout({ children }) {
  const fontSize = useThemeStore((s) => s.fontSize)
  const darkMode = useThemeStore((s) => s.darkMode)

  return (
    <div
      className={`layout ${darkMode ? 'dark' : ''}`}
      style={{ fontSize: `${fontSize}px` }}
    >
      <Navigation />
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} SSG Demo. Built with React 18 + Vite SSG + Zustand.</p>
        </div>
      </footer>
    </div>
  )
}
