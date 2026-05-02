import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import axios from 'axios'

function timeAgo(dateStr, language) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = Math.floor((now - date) / 1000)
  if (diff < 60) return language === 'hi' ? 'अभी' : 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)} ${language === 'hi' ? 'मिनट पहले' : 'min ago'}`
  if (diff < 86400) return `${Math.floor(diff / 3600)} ${language === 'hi' ? 'घंटे पहले' : 'hr ago'}`
  return `${Math.floor(diff / 86400)} ${language === 'hi' ? 'दिन पहले' : 'days ago'}`
}

function SkeletonCard() {
  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: '140px', borderRadius: '12px 12px 0 0' }} />
      <div style={{ padding: '16px' }}>
        <div className="skeleton" style={{ height: '14px', marginBottom: '8px', width: '40%' }} />
        <div className="skeleton" style={{ height: '18px', marginBottom: '6px' }} />
        <div className="skeleton" style={{ height: '14px', width: '70%' }} />
      </div>
    </div>
  )
}

export default function News() {
  const { t, language } = useLanguage()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState('live')
  const [error, setError] = useState(false)

  const fetchNews = async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await axios.get(`/api/news?lang=${language}`)
      setArticles(res.data.articles || [])
      setSource(res.data.source)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [language])

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h1>📰 {t('news.title')}</h1>
              <p style={{ marginTop: '6px' }}>{t('news.subtitle')}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {source === 'live' ? (
                <span className="badge" style={{ background: '#DCFCE7', color: '#15803D' }}>
                  🟢 {t('news.live_badge')}
                </span>
              ) : (
                <span className="badge" style={{ background: '#FEF3C7', color: '#D97706' }}>
                  📋 {t('news.mock_badge')}
                </span>
              )}
              <button onClick={fetchNews} className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                🔄 Refresh
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div style={{
            padding: '12px 16px',
            background: '#FEF3C7',
            border: '1px solid #FDE68A',
            borderRadius: 'var(--radius-sm)',
            color: '#92400E',
            fontSize: '0.85rem',
            marginBottom: '24px',
          }}>
            ⚠️ {t('news.error')}
          </div>
        )}

        <div className="grid-3">
          {loading
            ? Array(9).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : articles.map((article, i) => (
              <article key={i} className="card" style={{ padding: '0', overflow: 'hidden' }}>
                {/* Image */}
                <div style={{
                  height: '140px',
                  background: 'var(--surface-2)',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={article.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => {
                        e.target.style.display = 'none'
                        e.target.parentElement.style.display = 'flex'
                        e.target.parentElement.style.alignItems = 'center'
                        e.target.parentElement.style.justifyContent = 'center'
                        e.target.parentElement.innerHTML = '<span style="font-size:2.5rem">📰</span>'
                      }}
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                      <span style={{ fontSize: '2.5rem' }}>📰</span>
                    </div>
                  )}
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    background: 'rgba(0,0,0,0.65)',
                    color: 'white',
                    fontSize: '0.7rem',
                    padding: '2px 8px',
                    borderRadius: '10px',
                  }}>
                    {article.source?.name || 'News'}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    🕐 {timeAgo(article.publishedAt, language)}
                  </div>
                  <h3 style={{
                    fontSize: '0.9rem',
                    lineHeight: '1.45',
                    marginBottom: '10px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {article.title}
                  </h3>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                    style={{ padding: '6px 14px', fontSize: '0.78rem', width: '100%', justifyContent: 'center' }}
                  >
                    {t('news.read_more')} →
                  </a>
                </div>
              </article>
            ))
          }
        </div>
      </div>
    </div>
  )
}
