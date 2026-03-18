import { useThemeStore } from '../store/useThemeStore'

export default function ThemeControls() {
  const fontSize = useThemeStore((s) => s.fontSize)
  const darkMode = useThemeStore((s) => s.darkMode)
  const increase = useThemeStore((s) => s.increaseFontSize)
  const decrease = useThemeStore((s) => s.decreaseFontSize)
  const reset = useThemeStore((s) => s.resetFontSize)
  const toggleDark = useThemeStore((s) => s.toggleDarkMode)

  return (
    <div className="theme-controls">
      <button
        className="theme-btn"
        onClick={toggleDark}
        aria-label={darkMode ? '切换亮色模式' : '切换暗色模式'}
        title={darkMode ? '亮色模式' : '暗色模式'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
      <div className="font-controls">
        <button className="theme-btn" onClick={decrease} title="缩小字体">A-</button>
        <button className="theme-btn font-reset" onClick={reset} title="重置字体">{fontSize}</button>
        <button className="theme-btn" onClick={increase} title="放大字体">A+</button>
      </div>
    </div>
  )
}
