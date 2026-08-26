import { Link } from 'react-router-dom'
export default function UnavailableModule({ title, detail, apiStatus, action = 'Return home' }) {
  return <main className="page-shell content-page"><p className="eyebrow">Live integration</p><h1>{title}</h1><div className="empty-card"><div className="empty-icon">↗</div><h2>This feature is ready for its API module.</h2><p>{detail}</p><p className="endpoint-note">The current backend only publishes <code>GET /api/health</code>. No feature endpoints have been assumed or invented.</p><div className="empty-actions"><Link className="button button-primary" to="/">{action}</Link><span className={apiStatus.online ? 'status-live' : 'status-offline'}>{apiStatus.online ? 'API connection is live' : 'API connection is unavailable'}</span></div></div></main>
}
