import { useLanguage } from '../context/LanguageContext'
import timelineData from '../data/timeline.json'

const statusColors = {
  completed: { bg: '#DCFCE7', text: '#15803D', dot: '#22C55E' },
  active: { bg: '#FEF3C7', text: '#D97706', dot: '#F59E0B' },
  upcoming: { bg: '#EFF6FF', text: '#2563EB', dot: '#93C5FD' },
}

export default function Timeline() {
  const { t, language } = useLanguage()

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>🗓️ {t('timeline.title')}</h1>
          <p>{t('timeline.subtitle')}</p>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {Object.entries(statusColors).map(([status, colors]) => (
            <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: colors.dot }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {t(`timeline.${status}`)}
              </span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '22px',
            top: '20px',
            bottom: '20px',
            width: '2px',
            background: 'var(--border)',
            zIndex: 0,
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {timelineData.map((item, idx) => {
              const colors = statusColors[item.status]
              const content = item[language]
              return (
                <div key={item.id} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                  {/* Step circle */}
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: colors.bg,
                    border: `2px solid ${colors.dot}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    flexShrink: 0,
                    zIndex: 1,
                    position: 'relative',
                  }}>
                    {item.status === 'completed' ? '✓' : item.icon}
                  </div>

                  {/* Card */}
                  <div className="card" style={{ flex: 1, marginTop: '4px' }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      marginBottom: '8px',
                      flexWrap: 'wrap',
                    }}>
                      <div>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          fontWeight: 600,
                          letterSpacing: '0.05em',
                        }}>
                          STEP {item.id}
                        </span>
                        <h3 style={{ marginTop: '2px', fontSize: '1.05rem' }}>{content.title}</h3>
                      </div>
                      <span className={`badge badge-${item.status}`}>
                        {t(`timeline.${item.status}`)}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 500 }}>
                      {content.subtitle}
                    </p>
                    <p style={{ fontSize: '0.88rem', lineHeight: '1.7' }}>
                      {content.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
