import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import ChatAssistant from '../components/ChatAssistant'

const quickLinks = [
  { path: '/timeline', emoji: '📅', key: 'quick_timeline', color: '#E8601C' },
  { path: '/checklist', emoji: '✅', key: 'quick_checklist', color: '#1A7A3B' },
  { path: '/news', emoji: '📰', key: 'quick_news', color: '#1E40AF' },
  { path: '/updates', emoji: '📢', key: 'quick_updates', color: '#7C3AED' },
]

const stats = [
  { value: '7', key: 'stat_phases', icon: '🗓️' },
  { value: '97.8', key: 'stat_voters', icon: '🏟️' },
  { value: '10.5', key: 'stat_booths', icon: '📍' },
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <div className="page">
      <div className="container">
        {/* Hero */}
        <div style={{
          textAlign: 'center',
          padding: '40px 0 48px',
        }}>
          <div style={{
            display: 'inline-block',
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: '20px',
            letterSpacing: '0.05em',
          }}>
            🇮🇳 INDIA ELECTIONS
          </div>

          <h1 style={{ marginBottom: '12px' }}>
            {t('home.hero_title')}{' '}
            <span style={{ color: 'var(--primary)' }}>
              {t('home.hero_highlight')}
            </span>
          </h1>

          <p style={{
            fontSize: '1.1rem',
            maxWidth: '560px',
            margin: '0 auto 32px',
            color: 'var(--text-secondary)',
          }}>
            {t('home.hero_description')}
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/timeline" className="btn btn-primary">
              📅 {t('home.quick_timeline')}
            </Link>
            <Link to="/checklist" className="btn btn-outline">
              ✅ {t('home.quick_checklist')}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '48px',
        }}>
          {stats.map(stat => (
            <div key={stat.key} className="card" style={{ textAlign: 'center', padding: '20px 16px' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{stat.icon}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {t(`home.${stat.key}`)}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div style={{ marginBottom: '48px' }}>
          <div className="section-header">
            <h2>Explore</h2>
          </div>
          <div className="grid-2">
            {quickLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{ textDecoration: 'none' }}
              >
                <div className="card" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  borderLeft: `4px solid ${link.color}`,
                  cursor: 'pointer',
                }}>
                  <span style={{ fontSize: '2rem' }}>{link.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '2px' }}>
                      {t(`home.${link.key}`)}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {link.path.replace('/', '').charAt(0).toUpperCase() + link.path.slice(2)} →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div>
          <div className="section-header">
            <h2>{t('home.chat_title')}</h2>
            <p>{t('home.chat_description')}</p>
          </div>
          <ChatAssistant />
        </div>
      </div>
    </div>
  )
}
