import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Header from './components/Header'
import Home from './pages/Home'
import Timeline from './pages/Timeline'
import Checklist from './pages/Checklist'
import News from './pages/News'
import OfficialUpdates from './pages/OfficialUpdates'

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/checklist" element={<Checklist />} />
            <Route path="/news" element={<News />} />
            <Route path="/updates" element={<OfficialUpdates />} />
          </Routes>
        </main>
        <footer style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          padding: '24px',
          textAlign: 'center',
          marginTop: '40px'
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Election Assistant — Built for Indian voters &nbsp;|&nbsp;
            For official information visit{' '}
            <a href="https://eci.gov.in" target="_blank" rel="noreferrer">
              eci.gov.in
            </a>
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '6px' }}>
            This is a prototype. All official updates are sample data for demonstration only.
          </p>
        </footer>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
