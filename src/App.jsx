import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HomePage } from '@/pages/HomePage'
import { useTheme } from '@/hooks/useTheme'
import '@/styles/tokens.css'
import '@/styles/global.css'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <BrowserRouter>
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        style={{
          position: 'absolute',
          top: '-40px',
          left: '16px',
          background: 'var(--accent-cyan)',
          color: '#0B0F14',
          padding: '8px 16px',
          borderRadius: '0 0 8px 8px',
          fontWeight: 600,
          fontSize: '14px',
          zIndex: 999,
          transition: 'top 0.2s',
        }}
        onFocus={e => e.target.style.top = '0'}
        onBlur={e  => e.target.style.top = '-40px'}
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Future routes */}
        {/* <Route path="/work" element={<WorkPage />} /> */}
        {/* <Route path="/work/:slug" element={<ProjectPage />} /> */}
        {/* <Route path="/about" element={<AboutPage />} /> */}
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}
