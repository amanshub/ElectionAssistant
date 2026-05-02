import { useLanguage } from '../context/LanguageContext'
import updatesData from '../data/official-updates.json'

const categoryColors = {
  schedule: { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
  voters: { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' },
  conduct: { bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' },
  technology: { bg: '#FAF5FF', text: '#7C3AED', border: '#DDD6FE' },
  accessibility: { bg: '#ECFDF5', text: '#065F46', border: '#A7F3D0' },
  results: { bg: '#FFF1F2', text: '#BE123C', border: '#FECDD3' },
}

function formatDate(dateStr, language) {
  const date = new Date(dateStr)
  return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function OfficialUpdates() {
  const { t, language } = useLanguage()

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h1>📢 {t('updates.title')}</h1>
          <p>{t('updates.subtitle')}</p>
        </div>

        {/* Disclaimer Banner */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
          padding: '14px 18px',
          background: '#FFFBEB',
          border: '1px solid #FDE68A',
          borderRadius: 'var(--radius)',
          marginBottom: '32px',
        }}>
          <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#92400E', marginBottom: '2px' }}>
              Demo Data Notice
            </div>
            <p style={{ fontSize: '0.82rem', color: '#B45309', margin: 0 }}>
              {t('updates.disclaimer')}
            </p>
          </div>
          <a
            href="https://eci.gov.in/press-release/"
            target="_blank"
            rel="noreferrer"
            style={{ flexShrink: 0, fontSize: '0.78rem', color: '#D97706', fontWeight: 500, marginTop: '2px' }}
          >
            Visit ECI →
          </a>
        </div>

        {/* Updates Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {updatesData.map(update => {
            const content = update[language]
            const colors = categoryColors[update.category] || categoryColors.schedule

            return (
              <div key={update.id} className="card" style={{ padding: '20px 24px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '16px',
                  marginBottom: '12px',
                  flexWrap: 'wrap',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* ECI Logo placeholder */}
                    <div style={{
                      width: '40px',
                      height: '40px',
                      background: 'linear-gradient(135deg, #FF6B35, #138808)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      flexShrink: 0,
                    }}>
                      🏛️
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                        ELECTION COMMISSION OF INDIA
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {formatDate(update.date, language)}
                      </div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: colors.bg,
                    color: colors.text,
                    border: `1px solid ${colors.border}`,
                    letterSpacing: '0.03em',
                    whiteSpace: 'nowrap',
                  }}>
                    {t(`categories.${update.category}`)}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{content.title}</h3>
                <p style={{ fontSize: '0.88rem', lineHeight: '1.7', marginBottom: '12px' }}>
                  {content.description}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border)',
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    {content.source}
                  </span>
                  <a
                    href="https://eci.gov.in/press-release/"
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 500 }}
                  >
                    {t('updates.read_more')} →
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
