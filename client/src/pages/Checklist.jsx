import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import checklistData from '../data/checklist.json'

const STORAGE_KEY = 'ea_checklist'

export default function Checklist() {
  const { t, language } = useLanguage()
  const [checked, setChecked] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
  }, [checked])

  const toggle = (id) => {
    setChecked(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const reset = () => setChecked([])

  const progress = Math.round((checked.length / checklistData.length) * 100)

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>✅ {t('checklist.title')}</h1>
          <p>{t('checklist.subtitle')}</p>
        </div>

        {/* Progress */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
          }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '2px' }}>
                {t('checklist.progress')}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {checked.length} {t('checklist.of')} {checklistData.length} {t('checklist.steps_done')}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: progress === 100 ? 'var(--secondary)' : 'var(--primary)' }}>
                {progress}%
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          {progress === 100 && (
            <div style={{
              marginTop: '12px',
              padding: '10px 14px',
              background: 'var(--secondary-light)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--secondary)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textAlign: 'center',
            }}>
              🎉 {language === 'hi' ? 'आप मतदान के लिए पूरी तरह तैयार हैं!' : "You're fully ready to vote!"}
            </div>
          )}
        </div>

        {/* Checklist Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {checklistData.map(item => {
            const content = item[language]
            const isDone = checked.includes(item.id)
            return (
              <div
                key={item.id}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  padding: '18px 20px',
                  cursor: 'pointer',
                  borderColor: isDone ? 'var(--secondary)' : 'var(--border)',
                  background: isDone ? 'var(--secondary-light)' : 'var(--surface)',
                  transition: 'all 0.2s',
                }}
                onClick={() => toggle(item.id)}
              >
                {/* Checkbox */}
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  border: `2px solid ${isDone ? 'var(--secondary)' : 'var(--border)'}`,
                  background: isDone ? 'var(--secondary)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.2s',
                  marginTop: '2px',
                }}>
                  {isDone && (
                    <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 700 }}>✓</span>
                  )}
                </div>

                {/* Emoji */}
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{item.icon}</span>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    color: 'var(--text)',
                    textDecoration: isDone ? 'line-through' : 'none',
                    marginBottom: '4px',
                  }}>
                    {content.title}
                  </div>
                  <p style={{ fontSize: '0.84rem', lineHeight: '1.6', margin: 0 }}>
                    {content.description}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      onClick={e => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginTop: '8px',
                        fontSize: '0.8rem',
                        color: 'var(--primary)',
                        fontWeight: 500,
                      }}
                    >
                      🔗 {t('checklist.official_link')} →
                    </a>
                  )}
                </div>

                {/* Step badge */}
                <div style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  fontWeight: 600,
                  flexShrink: 0,
                }}>
                  {item.id}/{checklistData.length}
                </div>
              </div>
            )
          })}
        </div>

        {/* Reset */}
        {checked.length > 0 && (
          <div style={{ textAlign: 'center' }}>
            <button onClick={reset} className="btn btn-ghost">
              🔄 {t('checklist.reset')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
